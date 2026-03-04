import { notFound } from 'next/navigation';
import { collections, getCollectionBySlug, getCollectionItems } from '../_data/collections';
import { CollectionView } from './_components/CollectionView/CollectionView';

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function CollectionPage({ params }: PageProps) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const items = getCollectionItems(slug);

  return <CollectionView collection={collection} items={items} />;
}
