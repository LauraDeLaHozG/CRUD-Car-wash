import PageHeader from '../components/layout/PageHeader.jsx'
import BlogSection from '../components/sections/BlogSection.jsx'

export default function Blog() {
  return (
    <>
      <PageHeader title="Blog Grid" current="Blog" />
      <BlogSection />
    </>
  )
}
