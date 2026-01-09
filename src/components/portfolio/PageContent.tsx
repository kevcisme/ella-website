import { PageContent as PageContentType } from './types';

interface PageContentProps {
  content: PageContentType;
  onClick: () => void;
}

export function PageContent({ content, onClick }: PageContentProps) {
  const baseClasses = `
    relative w-full h-full overflow-hidden cursor-pointer
    transition-all duration-300 ease-out
    hover:shadow-2xl hover:-translate-y-1
    bg-[#F8F6F3]
  `;

  const renderTitleLayout = () => (
    <div className="flex flex-col items-center justify-center h-full p-8 md:p-12">
      {content.title && (
        <h1 
          className="font-fraunces text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-[#1A1A1A] leading-none text-center"
          style={{ 
            fontFamily: 'Fraunces, serif',
            letterSpacing: '-0.02em',
          }}
        >
          {content.title.split('').map((char, i) => (
            <span key={i} className="block">{char}</span>
          ))}
        </h1>
      )}
      {content.subtitle && (
        <p 
          className="mt-8 text-sm md:text-base tracking-[0.3em] text-[#2B2B2B] uppercase"
          style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 300 }}
        >
          {content.subtitle}
        </p>
      )}
    </div>
  );

  const renderFullImageLayout = () => (
    <div className="relative w-full h-full">
      {content.image && (
        <img 
          src={content.image} 
          alt="" 
          className="w-full h-full object-cover"
        />
      )}
      {(content.number || content.title) && (
        <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10">
          {content.number && (
            <span 
              className="block text-2xl md:text-4xl font-bold text-white drop-shadow-lg"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              {content.number}
            </span>
          )}
          {content.title && (
            <h2 
              className="text-lg md:text-xl text-white drop-shadow-lg mt-2"
              style={{ fontFamily: 'Newsreader, serif' }}
            >
              {content.title}
            </h2>
          )}
        </div>
      )}
    </div>
  );

  const renderImageTextLayout = () => (
    <div className="flex flex-col h-full p-6 md:p-10">
      {content.image && (
        <div className="flex-1 mb-6">
          <img 
            src={content.image} 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="space-y-3">
        {content.number && (
          <span 
            className="block text-2xl md:text-3xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'Fraunces, serif' }}
          >
            {content.number}
          </span>
        )}
        {content.title && (
          <h2 
            className="text-lg md:text-xl font-semibold text-[#1A1A1A]"
            style={{ fontFamily: 'Fraunces, serif' }}
          >
            {content.title}
          </h2>
        )}
        {content.body && (
          <p 
            className="text-sm md:text-base text-[#2B2B2B] leading-relaxed"
            style={{ fontFamily: 'Newsreader, serif' }}
          >
            {content.body}
          </p>
        )}
      </div>
    </div>
  );

  const renderGridLayout = () => (
    <div className="grid grid-cols-2 grid-rows-2 gap-3 h-full p-6 md:p-10">
      {content.image && (
        <>
          <div className="col-span-2 row-span-1">
            <img src={content.image} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="bg-[#E8E6E4]"></div>
          <div className="bg-[#D4D2D0]"></div>
        </>
      )}
    </div>
  );

  const renderContent = () => {
    switch (content.layout) {
      case 'title':
        return renderTitleLayout();
      case 'full-image':
        return renderFullImageLayout();
      case 'image-text':
        return renderImageTextLayout();
      case 'grid':
        return renderGridLayout();
      default:
        return renderFullImageLayout();
    }
  };

  return (
    <div 
      className={baseClasses}
      onClick={onClick}
      style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
        backgroundBlendMode: 'overlay',
      }}
    >
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
        }}
      />
      {renderContent()}
    </div>
  );
}
