import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Container, Section, Badge } from '../ui';
import { RECENT_NEWS } from '../../data/siteData';

const NewsItem = ({ tag, title, excerpt, date, url }) => (
  <article className="group cursor-pointer bg-white border border-gray-200 p-6 hover:border-black hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
    <div className="flex justify-between items-start mb-4">
      <Badge variant="default" size="sm">
        {tag}
      </Badge>
      <span className="text-xs font-bold text-gray-400 uppercase">{date}</span>
    </div>

    <h3 className="text-xl font-black mb-3 leading-tight group-hover:underline decoration-yellow-400 decoration-4 underline-offset-4">
      {title}
    </h3>

    <p className="text-gray-600 text-sm leading-relaxed mb-4">{excerpt}</p>

    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest mt-auto group-hover:text-yellow-600 transition-colors">
      Ler Notícia <ArrowUpRight size={14} />
    </div>
  </article>
);

const NewsGrid = () => {
  // Show only 3 most recent news
  const displayedNews = RECENT_NEWS.slice(0, 3);

  return (
    <Section background="gray" paddingY="lg" id="noticias">
      <Container>
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <h2 className="text-3xl font-black tracking-tighter uppercase">
            Inteligência de Mercado
          </h2>
          <Link
            to="/noticias"
            className="text-sm font-bold uppercase underline decoration-2 hover:bg-black hover:text-white px-2 py-1 transition-colors mt-4 md:mt-0"
          >
            Ver Todas as Notícias
          </Link>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayedNews.map((news) => (
            <Link key={news.id} to={news.url}>
              <NewsItem
                tag={news.tag}
                title={news.title}
                excerpt={news.excerpt}
                date={news.date}
                url={news.url}
              />
            </Link>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-16 p-8 md:p-12 bg-black text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-black mb-4">
                Fique por dentro das novidades
              </h3>
              <p className="text-gray-400">
                Receba as últimas notícias, eventos e insights do mercado de Live Marketing.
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
        </div>
      </Container>
    </Section>
  );
};

export default NewsGrid;
