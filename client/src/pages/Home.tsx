import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { APP_TITLE } from "@/const";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Search, DollarSign, Shield, TrendingUp, ArrowRight, MapPin } from "lucide-react";
import { NotificationBanner } from "@/components/NotificationBanner";

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [selectedState, setSelectedState] = useState<string>("");
  const { data: states } = trpc.states.getAll.useQuery();

  const handleStateSearch = () => {
    if (selectedState && states) {
      const state = states.find(s => s.code === selectedState);
      if (state) {
        window.open(state.url, '_blank');
      }
    }
  };

  return (
    <div className="min-h-screen">
      {/* Notification Banner */}
      <NotificationBanner />
      
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-primary flex items-center gap-2">
              <DollarSign className="h-7 w-7" />
              {APP_TITLE}
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/about" className="text-foreground/80 hover:text-foreground transition-colors">About</Link>
              <Link href="/blog" className="text-foreground/80 hover:text-foreground transition-colors">Blog</Link>
              <Link href="/contact" className="text-foreground/80 hover:text-foreground transition-colors">Contact</Link>
              {isAuthenticated && (
                <Link href="/dashboard" className="text-foreground/80 hover:text-foreground transition-colors">Dashboard</Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-primary/10 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Find Your <span className="text-primary">Unclaimed Funds</span> Today
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-balance">
              Over $4.5 billion was returned to Americans last year. Search your state's treasury office to see if you have unclaimed money waiting for you.
            </p>
            
            {/* State Selector */}
            <Card className="max-w-2xl mx-auto shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                  Select Your State
                </CardTitle>
                <CardDescription>
                  Choose your state to search for unclaimed property
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-3">
                  <Select value={selectedState} onValueChange={setSelectedState}>
                    <SelectTrigger className="flex-1">
                      <SelectValue placeholder="Choose a state..." />
                    </SelectTrigger>
                    <SelectContent>
                      {states?.map((state) => (
                        <SelectItem key={state.code} value={state.code}>
                          {state.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button 
                    onClick={handleStateSearch} 
                    disabled={!selectedState}
                    size="lg"
                    className="gap-2"
                  >
                    <Search className="h-4 w-4" />
                    Search Now
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-3">
                  All state searches are 100% free through official government websites
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Use Our Service?</h2>
            <p className="text-xl text-muted-foreground">
              We make finding unclaimed funds simple and secure
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle>100% Free Searches</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Access official state treasury databases at no cost. We never charge for basic searches.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Search className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Easy State Lookup</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Quickly find your state's unclaimed property office with our simple directory.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Expert Guidance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Get help with the claim process through our premium assistance services.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-4">Our Service Fees</h2>
              <p className="text-xl text-primary font-semibold mb-2">No Charge if we fail to recover funds!</p>
              <p className="text-muted-foreground">We only get paid when you get paid. Simple, transparent pricing.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {/* Tier 1 */}
              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardHeader className="text-center pb-4">
                  <div className="mb-4">
                    <div className="text-5xl font-bold text-primary mb-2">20%</div>
                    <div className="text-sm text-muted-foreground">Commission Rate</div>
                  </div>
                  <CardTitle className="text-xl">Up to $1,000</CardTitle>
                  <CardDescription className="text-base mt-2">
                    For recovered funds up to $1,000
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <DollarSign className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Example: $500 recovered = $100 fee</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <DollarSign className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Example: $1,000 recovered = $200 fee</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tier 2 */}
              <Card className="border-2 border-primary shadow-lg transform md:scale-105 relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
                <CardHeader className="text-center pb-4 pt-8">
                  <div className="mb-4">
                    <div className="text-5xl font-bold text-primary mb-2">18%</div>
                    <div className="text-sm text-muted-foreground">Commission Rate</div>
                  </div>
                  <CardTitle className="text-xl">$1,000 - $1,900</CardTitle>
                  <CardDescription className="text-base mt-2">
                    For recovered funds between $1,000 and $1,900
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <DollarSign className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Example: $1,200 recovered = $216 fee</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <DollarSign className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Example: $1,500 recovered = $270 fee</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tier 3 */}
              <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
                <CardHeader className="text-center pb-4">
                  <div className="mb-4">
                    <div className="text-5xl font-bold text-primary mb-2">15%</div>
                    <div className="text-sm text-muted-foreground">Commission Rate</div>
                  </div>
                  <CardTitle className="text-xl">$1,900+</CardTitle>
                  <CardDescription className="text-base mt-2">
                    For recovered funds $1,900 and above
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <DollarSign className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Example: $2,500 recovered = $375 fee</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <DollarSign className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Example: $5,000 recovered = $750 fee</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <p className="text-xl text-primary font-semibold mb-6">No Charge if we fail to recover funds!</p>
              <div className="bg-muted/50 rounded-lg p-6 max-w-3xl mx-auto">
                <h3 className="font-semibold text-lg mb-3">What's Included:</h3>
                <div className="grid md:grid-cols-2 gap-3 text-sm text-left">
                  <div className="flex items-start gap-2">
                    <Shield className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Complete claim assistance</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Shield className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Document preparation</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Shield className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Multi-state search coordination</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Shield className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Expert guidance throughout</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is Unclaimed Property */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">What is Unclaimed Property?</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground mb-6">
                Unclaimed property (also called abandoned property) refers to money or property in financial institutions 
                or companies where there has been no activity or contact with the owner for a specific period of time.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Common Types Include:</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Inactive bank accounts</li>
                      <li>• Uncashed checks</li>
                      <li>• Insurance policies</li>
                      <li>• Stocks and dividends</li>
                      <li>• Utility deposits</li>
                      <li>• Safe deposit box contents</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">How It Works:</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Property held for set period</li>
                      <li>• Turned over to state if unclaimed</li>
                      <li>• State holds indefinitely</li>
                      <li>• You can claim anytime</li>
                      <li>• No time limit to claim</li>
                      <li>• Always free to search</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Find Your Money?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Start your search today. It only takes a few minutes and could reunite you with forgotten funds.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" variant="secondary" className="gap-2">
              Search Now
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Link href="/about">
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                Learn More
              </Button>
            </Link>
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
                <li><Link href="/about" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
                <li><Link href="/blog" className="text-muted-foreground hover:text-foreground">Blog</Link></li>
                <li><Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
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

