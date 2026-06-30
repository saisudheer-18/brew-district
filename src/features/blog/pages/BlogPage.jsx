import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card.jsx';

const posts = [
  { title: 'Brewing a premium coffee experience', summary: 'Discover the ingredients and service principles behind Brew District.', href: '/blog' },
  { title: 'Launching a coffee program for your hospitality brand', summary: 'A guide for operators who want a luxury beverage line.', href: '/blog' }
];

export default function BlogPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Journal</p>
        <h1 className="text-3xl font-semibold text-slate-900">Stories behind every cup.</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map(post => (
          <Card key={post.title}>
            <h2 className="text-xl font-semibold text-slate-900">{post.title}</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">{post.summary}</p>
            <Link to={post.href} className="mt-6 inline-flex text-sm font-semibold text-brand-700 hover:text-brand-800">Read article</Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
