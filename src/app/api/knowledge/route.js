import { readdir, stat } from 'fs/promises'
import { join, extname } from 'path'
import { NextResponse } from 'next/server'
import knowledgeManifest from '@/constants/knowledge-manifest.json'

const typeMap = {
  '.pdf': 'pdf',
  '.doc': 'docx',
  '.docx': 'docx',
  '.ppt': 'ppt',
  '.pptx': 'ppt',
  '.xlsx': 'xlsx',
  '.xls': 'xlsx',
  '.md': 'md',
  '.markdown': 'md',
  '.xmind': 'xmind',
  '.png': 'image',
  '.jpg': 'image',
  '.jpeg': 'image',
  '.gif': 'image',
  '.webp': 'image',
  '.svg': 'image',
  '.fig': 'fig',
}

function getFileType(filename) {
  const ext = extname(filename).toLowerCase()
  return typeMap[ext] || 'file'
}

export async function GET() {
  // Vercel 上文件系统只读，public 目录不会出现在运行时，改用构建时生成的静态清单
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(knowledgeManifest)
  }

  try {
    const dirPath = join(process.cwd(), 'public', 'knowledge')
    const files = await readdir(dirPath)

    const fileList = await Promise.all(
      files
        .filter((f) => !f.startsWith('.'))
        .map(async (f) => {
          const fileStat = await stat(join(dirPath, f))
          const originalName = f.replace(/^\d+-/, '')
          const type = getFileType(f)
          return {
            name: originalName,
            filename: f,
            url: `/knowledge/${f}`,
            type,
            date: fileStat.mtime.toISOString().split('T')[0],
            size: fileStat.size,
          }
        })
    )

    fileList.sort((a, b) => b.date.localeCompare(a.date))

    return NextResponse.json(fileList)
  } catch {
    return NextResponse.json([])
  }
}
