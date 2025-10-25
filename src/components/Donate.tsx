import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, QrCode, Building2, Shield, IndianRupee } from "lucide-react";

const Donate = () => {
  const impactData = [
    { amount: "₹200", impact: "Feeds 2 animals for a week", icon: "🍽️" },
    { amount: "₹500", impact: "Feeds 5 animals for a week", icon: "🥗" },
    { amount: "₹1,000", impact: "Vaccination for 5 animals", icon: "💉" },
    { amount: "₹2,500", impact: "Emergency medical treatment", icon: "🏥" },
    { amount: "₹5,000", impact: "Monthly shelter maintenance", icon: "🏠" },
    { amount: "₹10,000", impact: "Complete rescue operation", icon: "🚑" }
  ];

  return (
    <section id="donate" className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <div className="flex justify-center mb-6">
              <div className="bg-primary/10 rounded-full p-6">
                <Heart className="text-primary" size={48} />
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Your Donation = Their Life
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every rupee you donate directly funds rescue operations, medical care, and feeding programs. 
              See exactly how your contribution makes a difference.
            </p>
          </div>

          {/* Impact Calculator */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
              Your Impact
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {impactData.map((item, index) => (
                <Card key={index} className="text-center p-4 hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="font-bold text-primary mb-1">{item.amount}</div>
                  <div className="text-xs text-muted-foreground">{item.impact}</div>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* UPI Payment */}
            <Card className="hover:shadow-xl transition-all border-border">
              <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
                <div className="flex items-center gap-3 mb-2">
                  <QrCode className="text-primary" size={28} />
                  <CardTitle className="text-2xl">UPI Payment</CardTitle>
                </div>
                <p className="text-muted-foreground">Quick and secure instant payments</p>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                <div className="bg-card border-2 border-dashed border-border rounded-lg p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center mb-4">
                      <QrCode size={120} className="text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Scan to donate via UPI
                    </p>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">UPI ID</p>
                  <p className="font-mono text-lg text-foreground font-semibold bg-muted p-2 rounded">
                    himanshighar@paytm
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Works with PhonePe, Paytm, GPay, and all UPI apps
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Bank Transfer */}
            <Card className="hover:shadow-xl transition-all border-border">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
                <div className="flex items-center gap-3 mb-2">
                  <Building2 className="text-primary" size={28} />
                  <CardTitle className="text-2xl">Bank Transfer</CardTitle>
                </div>
                <p className="text-muted-foreground">For larger donations and tax receipts</p>
              </CardHeader>
              <CardContent className="space-y-6 p-6">
                <div className="space-y-4">
                  <div className="bg-muted p-3 rounded">
                    <p className="text-sm text-muted-foreground mb-1">Account Name</p>
                    <p className="font-semibold text-foreground">HimanshiGhar Animal Welfare</p>
                  </div>
                  <div className="bg-muted p-3 rounded">
                    <p className="text-sm text-muted-foreground mb-1">Account Number</p>
                    <p className="font-mono text-foreground font-semibold">1234567890</p>
                  </div>
                  <div className="bg-muted p-3 rounded">
                    <p className="text-sm text-muted-foreground mb-1">IFSC Code</p>
                    <p className="font-mono text-foreground font-semibold">SBIN0001234</p>
                  </div>
                  <div className="bg-muted p-3 rounded">
                    <p className="text-sm text-muted-foreground mb-1">Bank Name</p>
                    <p className="font-semibold text-foreground">State Bank of India</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-green-50 p-3 rounded">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span>80G tax exemption available</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Transparency Section */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-8 mb-12">
            <h3 className="text-2xl font-bold text-center mb-6 text-foreground">
              Complete Transparency
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IndianRupee className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">100% Direct Impact</h4>
                <p className="text-sm text-muted-foreground">
                  Every rupee goes directly to animal care. Zero administrative overhead.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Monthly Updates</h4>
                <p className="text-sm text-muted-foreground">
                  Receive detailed reports on how your donations are making a difference.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Tax Benefits</h4>
                <p className="text-sm text-muted-foreground">
                  Get 80G tax exemption certificates for all donations above ₹500.
                </p>
              </div>
            </div>
          </div>

          {/* Recent Impact */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Recent Impact</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">15</div>
                <div className="text-sm text-muted-foreground">Animals fed today</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">3</div>
                <div className="text-sm text-muted-foreground">Rescued this week</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">5</div>
                <div className="text-sm text-muted-foreground">Medical treatments</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">2</div>
                <div className="text-sm text-muted-foreground">Happy adoptions</div>
              </div>
            </div>
          </div>

          <div className="text-center animate-fade-in">
            <blockquote className="text-lg text-muted-foreground italic max-w-2xl mx-auto">
              "The greatness of a nation can be judged by the way its animals are treated."
              <footer className="text-sm mt-2 text-primary font-medium">— Mahatma Gandhi</footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Donate;
