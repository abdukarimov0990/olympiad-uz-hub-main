import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, Star, Play, Filter, BookOpen, Calculator, Atom } from 'lucide-react';

const TestsSection = () => {
  const grades = [
    { grade: '5-sinf', count: 45, color: 'bg-primary' },
    { grade: '6-sinf', count: 52, color: 'bg-secondary' },
    { grade: '7-sinf', count: 48, color: 'bg-accent' },
    { grade: '8-sinf', count: 61, color: 'bg-success' },
    { grade: '9-sinf', count: 58, color: 'bg-warning' },
    { grade: '10-sinf', count: 43, color: 'bg-primary' },
    { grade: '11-sinf', count: 39, color: 'bg-secondary' },
  ];

  const subjects = [
    { name: 'Algebra', icon: Calculator, count: 145 },
    { name: 'Geometriya', icon: BookOpen, count: 132 },
    { name: 'Fizika', icon: Atom, count: 89 },
  ];

  const featuredTests = [
    {
      id: 1,
      title: 'Algebra asoslari - 8-sinf',
      description: 'Kvadrat tenglamalar va funksiyalar bo\'yicha test',
      questions: 25,
      duration: 45,
      attempts: 1284,
      rating: 4.8,
      difficulty: 'O\'rtacha',
      subject: 'Algebra',
      image: '/placeholder.svg',
    },
    {
      id: 2,
      title: 'Geometriya olimpiadasi - 9-sinf',
      description: 'Uchburchak va to\'rtburchaklar mavzusida',
      questions: 30,
      duration: 60,
      attempts: 967,
      rating: 4.9,
      difficulty: 'Qiyin',
      subject: 'Geometriya',
      image: '/placeholder.svg',
    },
    {
      id: 3,
      title: 'Kombinatorika va ehtimollik',
      description: 'Matematik ehtimollik nazariyasi asoslari',
      questions: 20,
      duration: 40,
      attempts: 756,
      rating: 4.7,
      difficulty: 'Oson',
      subject: 'Algebra',
      image: '/placeholder.svg',
    },
  ];

  return (
    <section id="tests" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
            Matematik Testlar
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Har xil sinf va mavzular bo'yicha testlar. O'z bilimingizni sinab ko'ring va 
            olimpiadaga tayyorlaning.
          </p>
        </div>

        {/* Grade Selection */}
        <div className="mb-12 animate-fade-in-up">
          <h3 className="text-xl font-semibold mb-6 text-center">Sinf bo'yicha tanlang:</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {grades.map((item, index) => (
              <Card 
                key={item.grade} 
                className="cursor-pointer hover:scale-105 transition-all duration-300 hover:shadow-medium border-2 hover:border-primary/20"
              >
                <CardContent className="p-6 text-center">
                  <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center mx-auto mb-3 shadow-soft`}>
                    <span className="text-white font-bold">{index + 5}</span>
                  </div>
                  <h4 className="font-semibold text-sm mb-1">{item.grade}</h4>
                  <p className="text-xs text-muted-foreground">{item.count} test</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Subject Filters */}
        <div className="mb-12 animate-fade-in-up">
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="outline" className="flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span>Barcha fanlar</span>
            </Button>
            {subjects.map((subject) => (
              <Button 
                key={subject.name} 
                variant="outline" 
                className="flex items-center space-x-2 hover:bg-primary/5"
              >
                <subject.icon className="w-4 h-4" />
                <span>{subject.name}</span>
                <Badge variant="secondary" className="ml-2">
                  {subject.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Tests */}
        <div className="animate-fade-in-up">
          <h3 className="text-2xl font-semibold mb-8 text-center">Mashhur testlar</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTests.map((test) => (
              <Card 
                key={test.id} 
                className="group cursor-pointer hover:scale-105 transition-all duration-300 hover:shadow-large border-2 hover:border-primary/20 bg-gradient-card"
              >
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="text-xs">
                      {test.subject}
                    </Badge>
                    <Badge 
                      variant={test.difficulty === 'Oson' ? 'default' : test.difficulty === 'O\'rtacha' ? 'secondary' : 'destructive'}
                    >
                      {test.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">
                    {test.title}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {test.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-primary" />
                      <span>{test.questions} savol</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-accent" />
                      <span>{test.duration} daq</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-success" />
                      <span>{test.attempts}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-secondary fill-current" />
                      <span>{test.rating}</span>
                    </div>
                  </div>
                  
                  <Button className="w-full bg-gradient-primary hover:shadow-glow group-hover:scale-105 transition-all">
                    <Play className="w-4 h-4 mr-2" />
                    Testni boshlash
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="px-8 hover:bg-primary/5">
              Barcha testlarni ko'rish
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestsSection;