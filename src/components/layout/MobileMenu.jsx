import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ExternalLink, X } from 'lucide-react';
import { Button } from '../ui';
import { NAVIGATION, EXTERNAL_PLATFORMS, SOCIAL_LINKS } from '../../data/siteData';

const MobileMenu = ({ isOpen, onClose }) => {
  const [expandedItems, setExpandedItems] = useState({});

  const toggleExpand = (label) => {
    setExpandedItems((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ampro-navy/50"
        onClick={onClose}
      />

      {/* Menu Panel */}
      <div className="absolute top-0 right-0 h-full w-full max-w-sm bg-white border-l-2 border-ampro-navy overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-2 border-ampro-navy">
          <span className="text-xl font-black tracking-tighter">Menu</span>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 transition-colors"
            aria-label="Fechar menu"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-6">
          {NAVIGATION.main.map((item) => (
            <div key={item.label} className="border-b border-gray-200">
              {item.items ? (
                <>
                  <button
                    onClick={() => toggleExpand(item.label)}
                    className="w-full flex items-center justify-between py-4 text-sm font-bold uppercase tracking-widest"
                  >
                    {item.label}
                    <ChevronDown
                      size={18}
                      className={`transition-transform ${expandedItems[item.label] ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {expandedItems[item.label] && (
                    <div className="pb-4 pl-4">
                      {item.items.map((subItem) => (
                        <Link
                          key={subItem.href}
                          to={subItem.href}
                          onClick={onClose}
                          className="block py-2 text-sm font-medium text-gray-600 hover:text-ampro-navy hover:bg-ampro-yellow/20 px-2 transition-colors"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.href}
                  onClick={onClose}
                  className="block py-4 text-sm font-bold uppercase tracking-widest"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}

          {/* External Links */}
          <div className="mt-6 pt-6 border-t-2 border-ampro-navy">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 block">
              Plataformas
            </span>
            {NAVIGATION.external.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-3 text-sm font-bold uppercase tracking-widest"
              >
                {item.label}
                <ExternalLink size={14} />
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-6 pt-6 border-t-2 border-ampro-navy space-y-4">
            <a
              href={EXTERNAL_PLATFORMS.memberPortal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full"
            >
              <Button variant="outline" className="w-full">
                Login Membros
              </Button>
            </a>
            <Link to="/associe-se" onClick={onClose} className="block w-full">
              <Button variant="yellow" className="w-full">
                Associe-se
              </Button>
            </Link>
          </div>

          {/* Social Links */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 block">
              Redes Sociais
            </span>
            <div className="flex gap-4">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold hover:text-ampro-blue transition-colors"
              >
                Instagram
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold hover:text-ampro-blue transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold hover:text-ampro-blue transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default MobileMenu;
