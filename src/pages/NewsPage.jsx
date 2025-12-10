import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { Layout } from '../components/layout';
import { Container, Section, Badge, Button } from '../components/ui';
import { RECENT_NEWS, EXTERNAL_PLATFORMS } from '../data/siteData';

const NewsCard = ({ news, featured = false }) => {
  if (featured) {
    return (
      <Link to={news.url} className="block group">
        <article className="bg-white border-2 border-black hover:shadow-[8px_8px_0px_0px_#000] transition-all p-8 h-full">
          {/* Placeholder for featured image */}
          <div className="w-full h-48 bg-gray-200 mb-6 flex items-center justify-center text-gray-400 text-sm">
            [PLACEHOLDER: Imagem da notícia]
          </div>

          <div className="flex items-center gap-4 mb-4">
            <Badge variant="yellow">{news.tag}</Badge>
            <span className="text-xs font-bold text-gray-400 uppercase flex items-center gap-1">
              <Calendar size={12} />
              {news.date}
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-black mb-4 leading-tight group-hover:underline decoration-yellow-400 decoration-4 underline-offset-4">
            {news.title}
          </h2>

          <p className="text-gray-600 mb-6">{news.excerpt}</p>

          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest group-hover:text-yellow-600 transition-colors">
            Ler Notícia Completa <ArrowUpRight size={14} />
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link to={news.url} className="block group">
      <article className="bg-white border border-gray-200 hover:border-black hover:shadow-[4px_4px_0px_0px_#000] transition-all p-6 h-full">
        <div className="flex justify-between items-start mb-4">
          <Badge variant="default" size="sm">{news.tag}</Badge>
          <span className="text-xs font-bold text-gray-400 uppercase">{news.date}</span>
        </div>

        <h3 className="text-xl font-black mb-3 leading-tight group-hover:underline decoration-yellow-400 decoration-2 underline-offset-2">
          {news.title}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed mb-4">{news.excerpt}</p>

        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest mt-auto group-hover:text-yellow-600 transition-colors">
          Ler Mais <ArrowUpRight size={12} />
        </div>
      </article>
    </Link>
  );
};

const NewsPage = () => {
  const featuredNews = RECENT_NEWS[0];
  const otherNews = RECENT_NEWS.slice(1);

  return (
    <Layout>
      {/* Hero */}
      <Section background="white" paddingY="xl" className="pt-32 md:pt-40">
        <Container>
          <Badge variant="default" className="mb-6">
            Novidades
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6">
            NOTÍCIAS<br />
            <span className="text-yellow-400">DO SETOR</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Fique por dentro das últimas novidades, tendências e insights do mercado de Live Marketing.
          </p>
        </Container>
      </Section>

      {/* Featured + Grid */}
      <Section background="gray" paddingY="lg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Featured News */}
            <NewsCard news={featuredNews} featured />

            {/* Other News */}
            <div className="space-y-4">
              {otherNews.slice(0, 3).map((news) => (
                <NewsCard key={news.id} news={news} />
              ))}
            </div>
          </div>

          {/* More News */}
          {otherNews.length > 3 && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherNews.slice(3).map((news) => (
                <NewsCard key={news.id} news={news} />
              ))}
            </div>
          )}
        </Container>
      </Section>

      {/* Newsletter CTA */}
      <Section background="black" paddingY="lg">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
                Receba as novidades no seu e-mail
              </h2>
              <p className="text-gray-400">
                Cadastre-se na nossa newsletter e receba as principais notícias, eventos e insights do mercado de Live Marketing.
              </p>
            </div>

            <form className="flex flex-col md:flex-row gap-4">
              <input
                type="email"
                placeholder="Seu e-mail"
                className="flex-1 bg-white text-black border-2 border-white px-4 py-3 font-medium placeholder:text-gray-400"
                required
              />
              <button
                type="submit"
                className="bg-yellow-400 text-black px-8 py-3 font-bold uppercase tracking-widest hover:bg-white transition-colors border-2 border-yellow-400 hover:border-white"
              >
                Inscrever
              </button>
            </form>
          </div>
        </Container>
      </Section>

      {/* AMPRO Content */}
      <Section background="white" paddingY="lg">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-black tracking-tighter mb-6">
              Mais Conteúdo AMPRO
            </h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">
              Acesse nosso canal no YouTube para webinars, entrevistas e conteúdos exclusivos sobre Live Marketing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://www.youtube.com/AMPROContent"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors border-2 border-black"
              >
                AMPRO Content (YouTube)
              </a>
              <a
                href={EXTERNAL_PLATFORMS.awards.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-yellow-400 text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors border-2 border-black"
              >
                AMPRO Awards
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  );
};

export default NewsPage;
