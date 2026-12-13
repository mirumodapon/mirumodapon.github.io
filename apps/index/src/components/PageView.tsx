import { PageContent, PageHeader, type PageConfig, type PageDocument } from '@mirumo/page'

export function PageView({ document, config }: { document: PageDocument; config: PageConfig }) {
  return (
    <article className="ctp:mx-auto ctp:flex ctp:max-w-3xl ctp:flex-col ctp:gap-8 ctp:pt-6 ctp:sm:pt-10">
      <PageHeader title={document.title} description={document.description} />
      <PageContent html={document.html} components={config.components} />
    </article>
  )
}
