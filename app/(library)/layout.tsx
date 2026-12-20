'use client'

import { useParams } from 'next/navigation'
import { ToolsGrid } from '@/components/tools-grid'
import { categories, CategoryId } from '@/constants/categories'

export default function LibraryLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { category } = useParams<{ category?: string }>()
  const active = categories.find(({ id }) => id === category)
  return (
    <>
      <ToolsGrid activeCategory={active?.id ?? CategoryId.All} />
      {children}
    </>
  )
}
