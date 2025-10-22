import { Button } from "@/components/ui/button";
import { APP_TITLE } from "@/const";
import { trpc } from "@/lib/trpc";
import { Link, useParams } from "wouter";
import { DollarSign, ArrowLeft, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function BlogPost() {
  const params = useParams();
  const slug = params.slug as string;
  
  const { data: post, isLoading, error } = trpc.blog.getBySlug.useQuery({ slug });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading article...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Article Not Found</h2>
          <p className="text-muted-foreground mb-6">The article you're looking for doesn't exist.</p>
          <Link href="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <a className="text-2xl font-bold text-primary flex items-center gap-2">
                <DollarSign className="h-7 w-7" />
                {APP_TITLE}
              </a>
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/about"><a className="text-foreground/80 hover:text-foreground transition-colors">About</a></Link>
              <Link href="/blog"><a className="text-foreground font-medium">Blog</a></Link>
              <Link href="/contact"><a className="text-foreground/80 hover:text-foreground transition-colors">Contact</a></Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Article */}
      <article className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link href="/blog">
              <Button variant="ghost" className="mb-6 gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Blog
              </Button>
            </Link>

            {post.coverImage && (
              <div className="aspect-video w-full overflow-hidden rounded-lg mb-8">
                <img 
                  src={post.coverImage} 
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <Calendar className="h-4 w-4" />
              {post.publishedAt && format(new Date(post.publishedAt), 'MMMM d, yyyy')}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>

            {post.excerpt && (
              <p className="text-xl text-muted-foreground mb-8">{post.excerpt}</p>
            )}

            <div className="prose prose-lg max-w-none">
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">{APP_TITLE}</h3>
              <p className="text-sm text-muted-foreground">
                Helping Americans reclaim their unclaimed funds through official state treasury offices.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about"><a className="text-muted-foreground hover:text-foreground">About Us</a></Link></li>
                <li><Link href="/blog"><a className="text-muted-foreground hover:text-foreground">Blog</a></Link></li>
                <li><Link href="/contact"><a className="text-muted-foreground hover:text-foreground">Contact</a></Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="https://unclaimed.org" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">NAUPA</a></li>
                <li><a href="https://www.usa.gov/unclaimed-money" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">USA.gov</a></li>
                <li><a href="https://missingmoney.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">MissingMoney.com</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} {APP_TITLE}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

