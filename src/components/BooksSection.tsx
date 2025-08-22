import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, Eye, Download, Filter, BookOpen, Calculator, Atom } from 'lucide-react';

const BooksSection = () => {
  const categories = [
    { name: 'Algebra', icon: Calculator, count: 45 },
    { name: 'Geometriya', icon: BookOpen, count: 38 },
    { name: 'Fizika', icon: Atom, count: 27 },
  ];

  const featuredBooks = [
    {
      id: 1,
      title: 'Algebra va Sonlar Nazariyasi',
      description: 'Olimpiada uchun algebra asoslari va sonlar nazariyasi',
      author: 'Ahmadjon Qodirov',
      pages: 324,  
      rating: 4.9,
      downloads: 2841,
      category: 'Algebra',
      level: 'Yuqori',
      image: '/placeholder.svg',
    },
    {
      id: 2,
      title: 'Geometriya Olimpiadasi',
      description: 'Planimetriya va stereometriya masalalari',
      author: 'Sevara Karimova',
      pages: 256,
      rating: 4.8,
      downloads: 1956,
      category: 'Geometriya',
      level: 'O\'rtacha',
      image: '/placeholder.svg',
    },
    {
      id: 3,
      title: 'Kombinatorika va Graph Nazariyasi',
      description: 'Kombinatorika, ehtimollar va graf nazariyasi',
      author: 'Jasur Rahmatov',
      pages: 289,
      rating: 4.7,
      downloads: 1673,
      category: 'Algebra',
      level: 'Yuqori',
      image: '/placeholder.svg',
    },
    {
      id: 4,
      title: 'Matematik Induksiya',
      description: 'Matematik induksiya usuli va qo\'llanilishi',
      author: 'Malika Tursunova',
      pages: 187,
      rating: 4.6,
      downloads: 1284,
      category: 'Algebra',
      level: 'Oson',
      image: '/placeholder.svg',
    },
    {
      id: 5,
      title: 'Trigonometriya Asoslari',
      description: 'Trigonometrik funksiyalar va tenglamalar',
      author: 'Bekzod Saidov',
      pages: 298,
      rating: 4.8,
      downloads: 1789,
      category: 'Geometriya',
      level: 'O\'rtacha',
      image: '/placeholder.svg',
    },
    {
      id: 6,
      title: 'Fizika Olimpiadasi Masalalari',
      description: 'Mexanika, optika va termodinamika',
      author: 'Dilshod Normurodov',
      pages: 412,
      rating: 4.9,
      downloads: 2134,
      category: 'Fizika',
      level: 'Yuqori',
      image: '/placeholder.svg',
    },
  ];

  return (
    <section id="books" className="py-20">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
            Matematik Kitoblar
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Eng yaxshi matematik kitoblar to'plami. Olimpiadaga tayyorgarlik uchun 
            professional mualliflarning asarlarini o'qing.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-12 animate-fade-in-up">
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="outline" className="flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span>Barcha kategoriyalar</span>
            </Button>
            {categories.map((category) => (
              <Button 
                key={category.name} 
                variant="outline" 
                className="flex items-center space-x-2 hover:bg-primary/5"
              >
                <category.icon className="w-4 h-4" />
                <span>{category.name}</span>
                <Badge variant="secondary" className="ml-2">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Books Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-up">
          {featuredBooks.map((book) => (
            <Card 
              key={book.id} 
              className="group cursor-pointer hover:scale-105 transition-all duration-300 hover:shadow-large border-2 hover:border-primary/20 bg-gradient-card overflow-hidden"
            >
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="outline" className="text-xs">
                    {book.category}
                  </Badge>
                  <Badge 
                    variant={book.level === 'Oson' ? 'default' : book.level === 'O\'rtacha' ? 'secondary' : 'destructive'}
                  >
                    {book.level}
                  </Badge>
                </div>
                
                <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors mb-2">
                  {book.title}
                </CardTitle>
                
                <p className="text-sm text-muted-foreground mb-2">
                  {book.description}
                </p>
                
                <p className="text-sm font-medium text-accent">
                  {book.author}
                </p>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-primary" />
                    <span>{book.pages} sahifa</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Download className="w-4 h-4 text-success" />
                    <span>{book.downloads}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-secondary fill-current" />
                    <span>{book.rating}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Eye className="w-4 h-4 text-accent" />
                    <span>Ko'rish</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Button className="w-full bg-gradient-primary hover:shadow-glow group-hover:scale-105 transition-all">
                    <Eye className="w-4 h-4 mr-2" />
                    Kitobni o'qish
                  </Button>
                  <Button variant="outline" className="w-full text-xs">
                    <Download className="w-4 h-4 mr-2" />
                    Yuklab olish (PDF)
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8 hover:bg-primary/5">
            Barcha kitoblarni ko'rish
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BooksSection;