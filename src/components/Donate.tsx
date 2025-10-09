import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, QrCode, Building2 } from "lucide-react";

const Donate = () => {
  return (
    <section id="donate" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <div className="flex justify-center mb-6">
              <div className="bg-primary/10 rounded-full p-6">
                <Heart className="text-primary" size={48} />
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Every Rupee Counts
            </h2>
            <p className="text-xl text-muted-foreground">
              ₹500 feeds 5 animals for a week. Your support saves lives.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-all border-border">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <QrCode className="text-primary" size={28} />
                  <CardTitle className="text-2xl">UPI Payment</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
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
                  <p className="font-mono text-lg text-foreground font-semibold">
                    himanshighar@paytm
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all border-border">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Building2 className="text-primary" size={28} />
                  <CardTitle className="text-2xl">Bank Transfer</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Account Name
                  </p>
                  <p className="font-semibold text-foreground">
                    HimanshiGhar Animal Welfare
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    Account Number
                  </p>
                  <p className="font-mono text-foreground font-semibold">
                    1234567890
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">IFSC Code</p>
                  <p className="font-mono text-foreground font-semibold">
                    SBIN0001234
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Bank Name</p>
                  <p className="font-semibold text-foreground">
                    State Bank of India
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center animate-fade-in">
            <p className="text-muted-foreground italic">
              "The greatness of a nation can be judged by the way its animals
              are treated." — Mahatma Gandhi
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Donate;
