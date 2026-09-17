import { readFile, writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { NextResponse } from 'next/server'
import { defaultAboutBlocks } from '@/constants/data'
import aboutJson from '@/constants/about-content.json'

const contentPath = () => join(process.cwd(), 'public', 'about', 'about-content.json')

export async function GET() {
  // Vercel 上文件系统只读，public 目录不会出现在运行时，改用构建时固化的内容
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({
      blocks: Array.isArray(aboutJson.blocks) ? aboutJson.blocks : defaultAboutBlocks,
    })
  }

  try {
    const raw = await readFile(contentPath(), 'utf-8')
    const data = JSON.parse(raw)
    return NextResponse.json({
      blocks: Array.isArray(data.blocks) ? data.blocks : defaultAboutBlocks,
    })
  } catch {
    return NextResponse.json({ blocks: defaultAboutBlocks })
  }
}

export async function PUT(request) {
  try {
    const { blocks } = await request.json()

    if (!Array.isArray(blocks)) {
      return NextResponse.json({ error: '内容格式错误' }, { status: 400 })
    }

    const aligns = ['left', 'center', 'right']
    for (const b of blocks) {
      if (!b || typeof b.id !== 'string') {
        return NextResponse.json({ error: '内容格式错误' }, { status: 400 })
      }
      if (typeof b.text !== 'string' || !aligns.includes(b.textAlign) || !aligns.includes(b.imageAlign)) {
        return NextResponse.json({ error: '内容格式错误' }, { status: 400 })
      }
      if (!Array.isArray(b.images)) {
        return NextResponse.json({ error: '内容格式错误' }, { status: 400 })
      }
      for (const img of b.images) {
        if (typeof img !== 'object' || typeof img.url !== 'string' || typeof img.width !== 'number') {
          return NextResponse.json({ error: '内容格式错误' }, { status: 400 })
        }
      }
    }

    await mkdir(join(process.cwd(), 'public', 'about'), { recursive: true })
    await writeFile(contentPath(), JSON.stringify({ blocks }, null, 2), 'utf-8')

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: '保存失败' }, { status: 500 })
  }
}
