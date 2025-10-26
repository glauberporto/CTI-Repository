
import React from 'react';
import { LinkCard } from './components/LinkCard';
import { ShieldCheckIcon } from './components/icons';

interface Tool {
  name: string;
  url: string;
  description: string;
}

const tools: Tool[] = [
  {
    name: 'IntelX',
    url: 'https://intelx.io/',
    description: 'Um motor de busca e arquivo de dados para pesquisar em vazamentos, darknet e outras fontes.'
  },
  {
    name: 'LeakCheck.net',
    url: 'https://leakcheck.net/',
    description: 'Serviço para verificar se suas credenciais foram comprometidas em vazamentos de dados.'
  },
  {
    name: 'Snusbase',
    url: 'https://snusbase.com/',
    description: 'Índice de vazamentos de dados que permite pesquisar por email, nome de usuário ou senha.'
  },
  {
    name: 'Have I Been Pwned?',
    url: 'https://haveibeenpwned.com/',
    description: 'Verifique se seu e-mail ou telefone foi encontrado em algum vazamento de dados conhecido.'
  },
  {
    name: 'Leakpeek',
    url: 'https://leakpeek.com/',
    description: 'Motor de busca para encontrar informações pessoais em bancos de dados vazados publicamente.'
  },
  {
    name: 'BreachChecker',
    url: 'https://breachchecker.com/',
    description: 'Ferramenta para checar se suas informações foram expostas em violações de segurança online.'
  },
  {
    name: 'Leak-Lookup',
    url: 'https://leak-lookup.com/',
    description: 'Pesquise em uma grande coleção de vazamentos de dados para proteger suas contas online.'
  },
  {
    name: 'WeLeakInfo.to',
    url: 'http://weleakinfo.to',
    description: 'Acesso rápido à maior base de dados de vazamentos públicos para inteligência de ameaças.'
  },
  {
    name: 'LeakCheck.io',
    url: 'https://leakcheck.io/',
    description: 'Plataforma para monitorar e alertar sobre credenciais comprometidas em vazamentos.'
  }
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-10 md:mb-16">
          <div className="flex justify-center items-center gap-4 mb-4">
            <ShieldCheckIcon className="w-12 h-12 text-blue-400" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
              CTI Repository
            </h1>
          </div>
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
            Uma coleção de ferramentas de Cyber Threat Intelligence para verificar vazamentos de informações e proteger sua identidade digital.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool) => (
            <LinkCard key={tool.name} name={tool.name} url={tool.url} description={tool.description} />
          ))}
        </div>

        <footer className="text-center mt-12 md:mt-16 text-gray-500">
          <p>&copy; {new Date().getFullYear()} CTI Repository. Feito para fins educacionais.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
