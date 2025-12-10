import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-yellow-400 selection:text-black">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
