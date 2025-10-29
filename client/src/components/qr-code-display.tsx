import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, QrCode } from "lucide-react";
import { useState } from "react";

export function QRCodeDisplay() {
  const [isExpanded, setIsExpanded] = useState(false);

  const { data: qrData, isLoading } = useQuery<{ url: string; qrCodeDataUrl: string; message: string }>({
    queryKey: ["/api/qrcode"],
    staleTime: Infinity,
  });

  const handleDownload = () => {
    if (qrData?.qrCodeDataUrl) {
      const link = document.createElement('a');
      link.href = qrData.qrCodeDataUrl;
      link.download = 'qrcode_chamados_ti.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (isLoading) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {isExpanded ? (
        <Card className="shadow-xl w-80">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">QR Code de Acesso</CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsExpanded(false)}
                className="h-6 w-6"
                data-testid="button-collapse-qr"
              >
                ✕
              </Button>
            </div>
            <CardDescription className="text-xs">
              Escaneie para abrir chamados
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {qrData?.qrCodeDataUrl && (
              <div className="bg-white p-4 rounded-md">
                <img 
                  src={qrData.qrCodeDataUrl} 
                  alt="QR Code para abrir chamados" 
                  className="w-full h-auto"
                  data-testid="img-qrcode"
                />
              </div>
            )}
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground text-center">
                URL: {qrData?.url}
              </p>
              <Button
                variant="default"
                size="sm"
                className="w-full"
                onClick={handleDownload}
                data-testid="button-download-qr"
              >
                <Download className="w-4 h-4 mr-2" />
                Baixar QR Code
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Button
          size="lg"
          className="h-14 w-14 rounded-full shadow-xl"
          onClick={() => setIsExpanded(true)}
          data-testid="button-expand-qr"
        >
          <QrCode className="h-6 w-6" />
        </Button>
      )}
    </div>
  );
}
