import { bg } from '@/lib/img';

export default function Banner({ title, subtitle, img = 'hero' }) {
  return (
    <section className="banner" style={bg(img)}>
      <div className="banner-overlay">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}
