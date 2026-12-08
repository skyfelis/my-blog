import type { Root } from 'hast'
import type { VFile } from 'vfile'

export default function standaloneLinks() {
  return (tree: Root, file: VFile) => {
    const markdown = file.toString()
    for (const paragraph of tree.children) {
      if (paragraph.type !== 'element' || paragraph.tagName !== 'p') continue

      // Read the source because Markdown can split the marker into text and a link.
      const start = paragraph.position?.start.offset
      const end = paragraph.position?.end.offset
      if (start === undefined || end === undefined) continue
      const source = markdown.slice(start, end).trim()
      const match = /^\[(https?:\/\/[^\s<>]+):embed\]$/i.exec(source)
      let url = match?.[1]
      let label: string | undefined
      if (!url) {
        const [link] = paragraph.children
        if (paragraph.children.length !== 1 || link?.type !== 'element' || link.tagName !== 'a') continue
        const href = link.properties.href
        if (!source.startsWith('[') || !source.endsWith(':embed)') || typeof href !== 'string' || !href.endsWith(':embed')) continue
        url = href.slice(0, -':embed'.length)
        label = link.children.filter(node => node.type === 'text').map(node => node.value).join('')
      }
      if (!/^https?:\/\//i.test(url) || !URL.canParse(url)) continue

      paragraph.tagName = 'link-card'
      paragraph.properties = label ? { url, label } : { url }
      paragraph.children = []
    }
  }
}
