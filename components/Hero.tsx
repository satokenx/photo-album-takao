import { album } from '@/content/album';
import { assetPath } from '@/lib/assetPath';

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-photo">
        <img src={assetPath(`/${album.hero}`)} alt={`${album.title}の記念写真`} />
      </div>
      <div className="hero-text">
        <h1 className="hero-title">{album.title}</h1>
        <span className="hero-rule" aria-hidden="true" />
        <p className="hero-sub">{album.subtitle}</p>
        <p className="hero-meta">
          <span>{album.dateLabel}</span>
          <span>{album.place}</span>
        </p>
      </div>
    </header>
  );
}
