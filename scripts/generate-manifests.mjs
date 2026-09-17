import { readdir, stat, readFile, writeFile, mkdir } from 'fs/promises'
import { join, dirname, extname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const publicDir = join(root, 'public')
const outDir = join(root, 'src', 'constants')

const knowledgeTypeMap = {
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

// 优先从文件名前缀时间戳（上传时间）解析日期。
// git 不保留 mtime，Vercel 构建时所有文件 mtime 都是 clone 时间，用 stat.mtime 排序会乱。
function fileDate(filename, fileStat) {
  const m = filename.match(/^(\d+)-/)
  if (m) {
    const ts = Number(m[1])
    if (!Number.isNaN(ts)) {
      return new Date(ts).toISOString().split('T')[0]
    }
  }
  return fileStat.mtime.toISOString().split('T')[0]
}

async function listFiles(dir) {
  try {
    const files = await readdir(dir)
    return files.filter((f) => !f.startsWith('.'))
  } catch {
    return []
  }
}

async function buildMediaManifest() {
  const result = { horizontal: [], vertical: [] }
  const kinds = ['videos', 'images']

  for (const category of ['horizontal', 'vertical']) {
    for (const kind of kinds) {
      const dir = join(publicDir, 'media', category, kind)
      const files = await listFiles(dir)
      for (const f of files) {
        const fileStat = await stat(join(dir, f))
        result[category].push({
          name: f.replace(/^\d+-/, ''),
          filename: f,
          url: `/media/${category}/${kind}/${f}`,
          type: kind === 'videos' ? 'video' : 'image',
          date: fileDate(f, fileStat),
          size: fileStat.size,
        })
      }
    }
    result[category].sort((a, b) => b.date.localeCompare(a.date))
  }

  return result
}

async function buildKnowledgeManifest() {
  const dir = join(publicDir, 'knowledge')
  const files = await listFiles(dir)
  const list = []

  for (const f of files) {
    const fileStat = await stat(join(dir, f))
    list.push({
      name: f.replace(/^\d+-/, ''),
      filename: f,
      url: `/knowledge/${f}`,
      type: knowledgeTypeMap[extname(f).toLowerCase()] || 'file',
      date: fileDate(f, fileStat),
      size: fileStat.size,
    })
  }

  list.sort((a, b) => b.date.localeCompare(a.date))
  return list
}

// about 内容数据源在 public，构建时同步一份到 src/constants 供生产 import
async function syncAboutContent() {
  const src = join(publicDir, 'about', 'about-content.json')
  try {
    const raw = await readFile(src, 'utf-8')
    const data = JSON.parse(raw)
    await writeFile(join(outDir, 'about-content.json'), JSON.stringify(data, null, 2), 'utf-8')
  } catch {
    await writeFile(join(outDir, 'about-content.json'), JSON.stringify({ blocks: [] }, null, 2), 'utf-8')
  }
}

async function main() {
  await mkdir(outDir, { recursive: true })

  const [media, knowledge] = await Promise.all([
    buildMediaManifest(),
    buildKnowledgeManifest(),
  ])
  await syncAboutContent()

  await Promise.all([
    writeFile(join(outDir, 'media-manifest.json'), JSON.stringify(media, null, 2), 'utf-8'),
    writeFile(join(outDir, 'knowledge-manifest.json'), JSON.stringify(knowledge, null, 2), 'utf-8'),
  ])

  console.log(
    `✓ manifests generated: media ${media.horizontal.length + media.vertical.length} items, knowledge ${knowledge.length} items`
  )
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
