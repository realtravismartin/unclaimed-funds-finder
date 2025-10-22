import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_TITLE } from "@/const";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { DollarSign, ArrowLeft, Calendar, ArrowRight } from "lucide-react";
import { format } from "date-fns";

export default function Blog() {
  const { data: posts, isLoading } = trpc.blog.getPublished.useQuery();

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

      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="container mx-auto px-4">
          <Link href="/">
            <Button variant="ghost" className="mb-6 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Blog & Resources</h1>
            <p className="text-xl text-muted-foreground">
              Learn everything you need to know about unclaimed funds and the claim process
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading articles...</p>
              </div>
            ) : posts && posts.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-8">
                {posts.map((post) => (
                  <Card key={post.id} className="hover:shadow-lg transition-shadow">
                    {post.coverImage && (
                      <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                        <img 
                          src={post.coverImage} 
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Calendar className="h-4 w-4" />
                        {post.publishedAt && format(new Date(post.publishedAt), 'MMMM d, yyyy')}
                      </div>
                      <CardTitle className="text-2xl">{post.title}</CardTitle>
                      {post.excerpt && (
                        <CardDescription className="text-base mt-2">
                          {post.excerpt}
                        </CardDescription>
                      )}
                    </CardHeader>
                    <CardContent>
                      <Link href={`/blog/${post.slug}`}>
                        <Button variant="ghost" className="gap-2 px-0">
                          Read More
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <h3 className="text-2xl font-semibold mb-4">No Articles Yet</h3>
                <p className="text-muted-foreground mb-6">
                  We're working on creating helpful content about unclaimed funds. Check back soon!
                </p>
                <Link href="/">
                  <Button>Return Home</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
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

