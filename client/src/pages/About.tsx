import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_TITLE } from "@/const";
import { Link } from "wouter";
import { DollarSign, Target, Users, Award, ArrowLeft } from "lucide-react";

export default function About() {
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
              <Link href="/about"><a className="text-foreground font-medium">About</a></Link>
              <Link href="/blog"><a className="text-foreground/80 hover:text-foreground transition-colors">Blog</a></Link>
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
            <h1 className="text-5xl font-bold mb-6">About {APP_TITLE}</h1>
            <p className="text-xl text-muted-foreground">
              We're on a mission to help Americans reclaim billions in unclaimed funds
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8">Our Story</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="mb-6">
                Every year, billions of dollars in unclaimed property sit waiting to be reunited with their rightful owners. 
                These funds come from forgotten bank accounts, uncashed checks, insurance policies, and more. Despite being 
                held by state treasury offices, many Americans don't know how to find or claim this money.
              </p>
              <p className="mb-6">
                {APP_TITLE} was created to bridge this gap. We provide a simple, free directory to help you find your 
                state's official unclaimed property office. Our platform makes it easy to start your search and understand 
                the claim process.
              </p>
              <p>
                We believe that everyone deserves access to their own money, and we're committed to making the search 
                process as straightforward as possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Our Mission & Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <Target className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    To empower Americans to find and claim their unclaimed funds through easy access to official 
                    state resources and expert guidance.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Users className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Transparency</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    We only direct you to official government websites. All basic searches are free, and we're 
                    upfront about any premium services we offer.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Award className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Excellence</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    We maintain accurate, up-to-date information about all 50 states and provide educational 
                    resources to help you succeed.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How We Help */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">How We Help</h2>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Free State Directory</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Our comprehensive directory provides direct links to all 50 state unclaimed property offices, 
                    making it easy to start your search wherever you've lived.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Educational Resources</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Through our blog and guides, we explain what unclaimed property is, how the claim process works, 
                    and tips for successful claims.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Premium Assistance (Optional)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    For those who need extra help, we offer optional premium services including claim assistance, 
                    document preparation, and multi-state search coordination.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">By The Numbers</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-5xl font-bold mb-2">$4.5B</div>
                <p className="text-lg opacity-90">Returned Last Year</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">50+</div>
                <p className="text-lg opacity-90">States & Territories</p>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">100%</div>
                <p className="text-lg opacity-90">Free Searches</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Search?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of Americans who have successfully claimed their unclaimed funds.
          </p>
          <Link href="/">
            <Button size="lg" className="gap-2">
              Search Now
              <DollarSign className="h-4 w-4" />
            </Button>
          </Link>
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

