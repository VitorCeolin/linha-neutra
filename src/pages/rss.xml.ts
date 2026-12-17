import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { publicacoes } from '../posts';

export async function GET(context: APIContext) {
  const posts = await publicacoes();
  return rss({
    title: 'Linha Neutra',
    description: 'Projetos e inovação em estruturas',
    site: new URL(import.meta.env.BASE_URL, context.site),
    items: posts.map((post) => ({
      title: post.data.titulo,
      description: post.data.resumo,
      pubDate: post.data.data,
      link: `${import.meta.env.BASE_URL.replace(/\/$/, '')}/posts/${post.id}/`,
    })),
  });
}
