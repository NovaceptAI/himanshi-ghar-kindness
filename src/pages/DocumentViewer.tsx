import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  FileText, 
  Shield, 
  Heart, 
  Scale, 
  DollarSign, 
  Settings, 
  Paperclip,
  Menu,
  Eye,
  Download,
  Share2
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  documentPages, 
  documentSections, 
  getTotalPages, 
  getPageById, 
  getSectionByPageId 
} from "@/data/animalWelfareBill";

const iconMap = {
  BookOpen,
  FileText,
  Shield,
  Heart,
  Scale,
  DollarSign,
  Settings,
  Paperclip
};

const DocumentViewer = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<'document' | 'mindmap'>('document');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const totalPages = getTotalPages();
  const currentPageData = getPageById(currentPage);
  const currentSection = getSectionByPageId(currentPage);
  const progress = (currentPage / totalPages) * 100;

  useEffect(() => {
    // Auto-scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      setSidebarOpen(false);
    }
  };

  const goToPreviousPage = () => goToPage(currentPage - 1);
  const goToNextPage = () => goToPage(currentPage + 1);

  const MindMapView = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 pt-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Animal Welfare Bill 2025 - Mind Map
          </h2>
          <p className="text-lg text-gray-600">
            Click on any section to jump to that part of the document
          </p>
        </div>
        
        {/* Mind Map Container with proper spacing */}
        <div className="relative min-h-[800px] flex items-center justify-center">
          {/* Central Document Title */}
          <div className="relative z-10">
            <div className="bg-white rounded-full p-8 shadow-xl border-4 border-indigo-500">
              <div className="text-center">
                <BookOpen className="h-12 w-12 text-indigo-600 mx-auto mb-2" />
                <h3 className="text-xl font-bold text-gray-800">Animal Welfare</h3>
                <p className="text-sm text-gray-600">Bill 2025</p>
              </div>
            </div>
          </div>

          {/* Sections arranged in a circle around the center */}
          {documentSections.map((section, index) => {
            const angle = (360 / documentSections.length) * index;
            const radius = 320; // Increased radius for better spacing
            const x = Math.cos((angle - 90) * Math.PI / 180) * radius;
            const y = Math.sin((angle - 90) * Math.PI / 180) * radius;
            
            const IconComponent = iconMap[section.icon as keyof typeof iconMap];
            
            return (
              <div
                key={section.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
              >
                <Card
                  className="w-48 cursor-pointer hover:scale-110 transition-all duration-300 hover:shadow-xl"
                  style={{ borderColor: section.color }}
                  onClick={() => {
                    setCurrentPage(section.pages[0]);
                    setViewMode('document');
                  }}
                >
                  <CardContent className="p-4 text-center">
                    <div 
                      className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center"
                      style={{ backgroundColor: section.color + '20' }}
                    >
                      <IconComponent 
                        className="h-6 w-6" 
                        style={{ color: section.color }} 
                      />
                    </div>
                    <h4 className="font-semibold text-sm mb-2">{section.title}</h4>
                    <p className="text-xs text-gray-600 mb-2">{section.description}</p>
                    <Badge 
                      variant="outline" 
                      className="text-xs"
                      style={{ borderColor: section.color, color: section.color }}
                    >
                      {section.pages.length} pages
                    </Badge>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const DocumentView = () => (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-80 bg-white shadow-xl z-40 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Document Navigation</h3>
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)}>
              ×
            </Button>
          </div>
        </div>
        
        <div className="p-4 overflow-y-auto" style={{ height: 'calc(100vh - 80px)' }}>
          {documentSections.map((section) => {
            const IconComponent = iconMap[section.icon as keyof typeof iconMap];
            return (
              <div key={section.id} className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <IconComponent className="h-4 w-4" style={{ color: section.color }} />
                  <h4 className="font-medium text-sm">{section.title}</h4>
                </div>
                <div className="space-y-1">
                  {section.pages.map((pageNum) => {
                    const page = getPageById(pageNum);
                    if (!page) return null;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => goToPage(pageNum)}
                        className={`w-full text-left px-3 py-2 rounded text-sm hover:bg-gray-100 transition-colors ${
                          currentPage === pageNum ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-600'
                        }`}
                      >
                        <span className="text-xs text-gray-400 mr-2">p.{pageNum}</span>
                        {page.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex flex-col min-h-screen pt-16">
        {/* Top Navigation Bar */}
        <div className="bg-white border-b border-gray-200 sticky top-16 z-20">
          <div className="max-w-4xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSidebarOpen(true)}
                >
                  <Menu className="h-4 w-4 mr-2" />
                  Contents
                </Button>
                
                <div className="hidden md:flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    {currentSection?.title}
                  </Badge>
                  <span className="text-sm text-gray-500">
                    Page {currentPage} of {totalPages}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'mindmap' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode(viewMode === 'document' ? 'mindmap' : 'document')}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  {viewMode === 'document' ? 'Mind Map' : 'Document'}
                </Button>
                
                <Button variant="ghost" size="sm">
                  <Share2 className="h-4 w-4" />
                </Button>
                
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-3">
              <Progress value={progress} className="h-1" />
            </div>
          </div>
        </div>

        {/* Document Content */}
        <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-8">
          {currentPageData && (
            <Card className="mb-8">
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2">{currentPageData.title}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant="secondary"
                        style={{ 
                          backgroundColor: currentSection?.color + '20',
                          color: currentSection?.color,
                          borderColor: currentSection?.color + '40'
                        }}
                      >
                        {currentPageData.section}
                      </Badge>
                      <span className="text-sm text-gray-500">Page {currentPage}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-8">
                <div 
                  className="prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ 
                    __html: currentPageData.content
                      .replace(/\n/g, '<br>')
                      .replace(/#{1} (.*?)(<br>|$)/g, '<h1 class="text-3xl font-bold mb-4 text-gray-800">$1</h1>')
                      .replace(/#{2} (.*?)(<br>|$)/g, '<h2 class="text-2xl font-semibold mb-3 text-gray-700 mt-6">$1</h2>')
                      .replace(/#{3} (.*?)(<br>|$)/g, '<h3 class="text-xl font-medium mb-2 text-gray-700 mt-4">$1</h3>')
                      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
                      .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
                      .replace(/---/g, '<hr class="my-6 border-gray-300">')
                  }}
                />
              </CardContent>
            </Card>
          )}
        </div>

        {/* Navigation Controls */}
        <div className="bg-gray-50 border-t border-gray-200 p-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Button
              variant="outline"
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
              className="flex items-center gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                {currentPage} / {totalPages}
              </span>
              <div className="flex gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i;
                  return (
                    <Button
                      key={pageNum}
                      variant={pageNum === currentPage ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => goToPage(pageNum)}
                      className="w-8 h-8 p-0"
                    >
                      {pageNum}
                    </Button>
                  );
                })}
              </div>
            </div>

            <Button
              variant="outline"
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="flex items-center gap-2"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <Header />
      {viewMode === 'document' ? <DocumentView /> : <MindMapView />}
      <Footer />
    </div>
  );
};

export default DocumentViewer;
