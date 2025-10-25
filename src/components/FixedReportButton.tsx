import { useState } from "react";
import { AlertTriangle, Phone, Mail, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const FixedReportButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const contactMethods = [
    {
      icon: Phone,
      title: "Emergency Helpline",
      detail: "1962 (Animal Helpline)",
      description: "24/7 emergency line for immediate rescue",
      color: "bg-red-100 text-red-800 border-red-200"
    },
    {
      icon: Mail,
      title: "Email Report",
      detail: "report@himanshighar.org",
      description: "Send detailed reports with photos/videos",
      color: "bg-blue-100 text-blue-800 border-blue-200"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      detail: "+91 98765 43210",
      description: "Quick reporting via WhatsApp",
      color: "bg-green-100 text-green-800 border-green-200"
    }
  ];

  const reportingTips = [
    "Include location details (address, landmarks)",
    "Take photos/videos if safe to do so", 
    "Note date, time, and description of cruelty",
    "Provide your contact information",
    "Stay safe - don't confront abusers directly"
  ];

  return (
    <>
      {/* Fixed Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-destructive hover:bg-destructive/90 text-destructive-foreground shadow-lg hover:shadow-xl transition-all duration-300 rounded-full w-16 h-16 p-0"
        aria-label="Report Animal Cruelty"
      >
        <AlertTriangle className="w-6 h-6" />
      </Button>

      {/* Report Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl w-full max-h-[80vh] overflow-y-auto">
          <div className="relative">
            <Button
              onClick={() => setIsOpen(false)}
              variant="ghost"
              size="icon"
              className="absolute -top-2 -right-2"
            >
              <X className="w-4 h-4" />
            </Button>

            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-destructive" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Report Animal Cruelty
              </h2>
              <p className="text-muted-foreground">
                Your report can save a life. Choose the best way to reach us immediately.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-4 mb-8">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <Card 
                    key={index}
                    className="cursor-pointer hover:shadow-md transition-all"
                    onClick={() => {
                      if (method.title === "Emergency Helpline") {
                        window.open("tel:1962");
                      } else if (method.title === "Email Report") {
                        window.open("mailto:report@himanshighar.org?subject=Animal Cruelty Report");
                      } else if (method.title === "WhatsApp") {
                        window.open("https://wa.me/919876543210?text=I want to report animal cruelty");
                      }
                    }}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full ${method.color} flex items-center justify-center`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground">{method.title}</h3>
                          <p className="text-lg font-mono text-primary">{method.detail}</p>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Reporting Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-primary" />
                  Important Reporting Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {reportingTips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Emergency Note */}
            <div className="mt-6 p-4 bg-destructive/10 rounded-lg border border-destructive/20">
              <p className="text-sm text-center">
                <span className="font-semibold text-destructive">Emergency:</span>{" "}
                If an animal is in immediate danger, call{" "}
                <a href="tel:1962" className="font-semibold text-destructive underline">
                  1962
                </a>{" "}
                right away!
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FixedReportButton;
