export default function Post({ params }: { params: { slug: string } }) {
  return <h1>Стаття: {params.slug}</h1>;
}