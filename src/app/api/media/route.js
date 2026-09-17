import { readdir, stat, mkdir, writeFile, unlink } from 'fs/promises'
import { join, extname, basename } from 'path'
import { NextResponse } from 'next/server'
import mediaManifest from '@/constants/media-manifest.json'

const CATEGORIES = ['horizontal', 'vertical']

// 视频与图片分开目录存储，便于统一管理
// public/media/<category>/videos/ 与 public/media/<category>/images/
const KIND = {
  videos: 'video',
  images: 'image',
}

const typeMap = {
  '.mp4': 'video',
  '.mov': 'video',
  '.webm': 'video',
  '.m4v': 'video',
  '.png': 'image',
  '.jpg': 'image',
  '.jpeg': 'image',
  '.gif': 'image',
  '.webp': 'image',
}

function getFileType(filename) {
  const ext = extname(filename).toLowerCase()
  return typeMap[ext] || null
}

export async function GET() {
  // Vercel 上文件系统只读，public 目录不会出现在运行时，改用构建时生成的静态清单
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(mediaManifest)
  }

  const result = { horizontal: [], vertical: [] }

  for (const category of CATEGORIES) {
    for (const [kind, type] of Object.entries(KIND)) {
      const dirPath = join(process.cwd(), 'public', 'media', category, kind)
      try {
        const files = await readdir(dirPath)
        const mapped = await Promise.all(
          files
            .filter((f) => !f.startsWith('.'))
            .map(async (f) => {
              const fileStat = await stat(join(dirPath, f))
              return {
                name: f.replace(/^\d+-/, ''),
                filename: f,
                url: `/media/${category}/${kind}/${f}`,
                type,
                date: fileStat.mtime.toISOString().split('T')[0],
                size: fileStat.size,
              }
            })
        )
        result[category].push(...mapped)
      } catch {
        // 目录不存在时跳过
      }
    }
    result[category].sort((a, b) => b.date.localeCompare(a.date))
  }

  return NextResponse.json(result)
}

export async function POST(request) {
  try {
    const formData = await request.formData()
    const category = formData.get('category')
    const files = formData.getAll('files')

    if (!CATEGORIES.includes(category)) {
      return NextResponse.json({ error: '分类无效' }, { status: 400 })
    }
    if (!files || files.length === 0) {
      return NextResponse.json({ error: '未选择文件' }, { status: 400 })
    }

    const saved = []
    for (const file of files) {
      if (typeof file === 'string' || !file.name) continue
      const type = getFileType(file.name)
      if (!type) {
        return NextResponse.json(
          { error: `不支持的文件类型：${file.name}` },
          { status: 400 }
        )
      }

      const kind = type === 'video' ? 'videos' : 'images'
      const dirPath = join(process.cwd(), 'public', 'media', category, kind)
      await mkdir(dirPath, { recursive: true })

      const buffer = Buffer.from(await file.arrayBuffer())
      const filename = `${Date.now()}-${file.name}`
      await writeFile(join(dirPath, filename), buffer)

      saved.push({
        name: file.name,
        filename,
        url: `/media/${category}/${kind}/${filename}`,
        type,
      })
    }

    return NextResponse.json({ success: true, saved })
  } catch {
    return NextResponse.json({ error: '上传失败' }, { status: 500 })
  }
}

export async function DELETE(request) {
  try {
    const { category, filename } = await request.json()

    if (!CATEGORIES.includes(category)) {
      return NextResponse.json({ error: '分类无效' }, { status: 400 })
    }
    if (!filename || typeof filename !== 'string') {
      return NextResponse.json({ error: '缺少文件名' }, { status: 400 })
    }

    // 仅取文件名，防止路径穿越
    const safeName = basename(filename)
    const type = getFileType(safeName)
    const kind = type === 'video' ? 'videos' : 'images'
    const filePath = join(process.cwd(), 'public', 'media', category, kind, safeName)

    await unlink(filePath)
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: '删除失败' }, { status: 500 })
  }
}
