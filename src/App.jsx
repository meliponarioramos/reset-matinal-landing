import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { CheckCircle2, Clock, Sparkles, Target, Brain, Heart, Shield, ArrowRight } from 'lucide-react'
import './App.css'

function App() {
  const [isHovered, setIsHovered] = useState(false)

  const benefits = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Mente Renovada a Cada Manhã",
      description: "Aprenda a técnica de 10 minutos para reiniciar a sua mente, começando o dia com uma perspetiva fresca e positiva."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Liberte-se do Piloto Automático",
      description: "Assuma o comando das suas emoções e da sua rotina, vivendo de forma mais consciente e intencional."
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Foco, Energia e Clareza Incomparáveis",
      description: "Experimente um aumento significativo na sua capacidade de concentração, vitalidade e lucidez mental, antes mesmo de sair da cama."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Autodomínio Emocional Simplificado",
      description: "Descubra técnicas práticas e acessíveis para gerir as suas emoções, promovendo a paz interior."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Confiança e Autoestima Fortalecidas",
      description: "Construa uma base sólida de bem-estar interno, cultivando uma autoestima e autoconfiança que não dependem de validação externa."
    }
  ]

  const features = [
    "Aprenda a técnica de 10 minutos para reiniciar a sua mente, começando o dia com uma perspetiva fresca e positiva.",
    "Assuma o comando das suas emoções e da sua rotina, vivendo de forma mais consciente e intencional.",
    "Experimente um aumento significativo na sua capacidade de concentração, vitalidade e lucidez mental, antes mesmo de sair da cama.",
    "Descubra técnicas práticas e acessíveis para gerir as suas emoções, promovendo a paz interior.",
    "Construa uma base sólida de bem-estar interno, cultivando uma autoestima e autoconfiança que não dependem de validação externa.",
    "Um passo a passo direto, aplicável desde o primeiro dia, garantindo resultados visíveis e duradouros."
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium">
              <Clock className="w-4 h-4" />
              <span>Apenas 10 minutos por dia</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight animate-fade-in">
              Reset Matinal: Desperte o Seu<br />
              <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">
                Potencial em 10 Minutos
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Cansado de viver no piloto automático? Descubra o método simples e científico para transformar os seus primeiros 10 minutos do dia e recuperar o controlo da sua vida.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <a
                href="https://pay.hotmart.com/C102414743J"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-white text-indigo-600 hover:bg-white/90 text-lg px-8 py-6 shadow-2xl transition-all duration-300 hover:scale-105"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                Comece Agora por R$ 12,90
                <ArrowRight className={`ml-2 w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
              </a>
              <div className="flex items-center gap-2 text-white/90">
                <Shield className="w-5 h-5" />
                <span className="text-sm font-medium">Garantia de 7 dias</span>
              </div>
            </div>
          </div>
        </div>

        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="rgb(248, 250, 252)" />
          </svg>
        </div>
      </section>

      {/* Problem Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Cansado de Viver no Piloto Automático? A Solução Começa Agora.
          </h2>
          <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
            <p>
              Você já se sentiu a acordar com o corpo presente, mas a mente ainda presa na inércia? O ciclo diário de café, telemóvel e tarefas parece nunca mudar, deixando uma sensação persistente de vazio.
            </p>
            <p>
              É como se o mundo girasse a um ritmo frenético, enquanto você se sente estagnado, perdendo o prazer e o propósito na vida.
            </p>
            <p className="text-xl font-semibold text-indigo-600">
              Esta realidade é mais comum do que imagina, mas não tem de ser a sua.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              A Ciência por Trás de 10 Minutos que Transformam
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              O Reset Matinal não é apenas uma rotina; é um sistema comprovado, dividido em quatro etapas claras e concisas, desenhadas para se integrarem sem esforço na sua manhã.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                      {benefit.icon}
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold text-slate-900">
                        {benefit.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features List */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Vantagens Exclusivas: O Que o Reset Matinal Fará por Si
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Sem frases motivacionais vazias ou hábitos impossíveis de manter. Este programa foca-se em ações curtas, práticas e com fundamentação científica.
            </p>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
                  <p className="text-slate-700 leading-relaxed">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-8 flex items-center justify-center">
              <div className="text-center space-y-6">
                <div className="w-32 h-32 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg">
                  <Clock className="w-16 h-16 text-indigo-600" />
                </div>
                <div>
                  <p className="text-6xl font-bold text-indigo-600">10</p>
                  <p className="text-2xl font-semibold text-slate-700">minutos</p>
                  <p className="text-slate-600 mt-2">por dia</p>
                </div>
                <p className="text-lg font-medium text-slate-700">
                  Simples, direto e transformador
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <Card className="border-0 shadow-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white overflow-hidden">
          <CardContent className="p-8 sm:p-12 lg:p-16 relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>

            <div className="relative text-center space-y-8">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
                A Sua Transformação Começa Agora: Invista em Si!
              </h2>

              <div className="flex flex-col items-center gap-4">
                <div className="text-center">
                  <p className="text-white/80 text-lg mb-2">Por apenas</p>
                  <p className="text-6xl sm:text-7xl font-bold">R$ 12,90</p>
                </div>

                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                  <Shield className="w-5 h-5" />
                  <span className="font-medium">Garantia de 7 dias - Satisfação garantida</span>
                </div>
              </div>

              <a 
                href="https://pay.hotmart.com/C102414743J"
                >

                <Button
                  size="lg"
                  className="mb-5 bg-white text-indigo-600 hover:bg-white/90 text-xl px-12 py-8 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 font-bold"
                >
                  Adquira Já o Reset Matinal
                  <ArrowRight className="ml-2 w-6 h-6" />
                </Button>

              </a>

              <p className="text-white/90 text-sm max-w-2xl mx-auto">
                As instruções de acesso serão enviadas diretamente para o seu email após a compra. Não adie mais a oportunidade de recuperar o controlo do seu dia e da sua vida.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400">
            © 2025 Reset Matinal. Todos os direitos reservados.
          </p>
          <p className="text-slate-500 text-sm mt-2">
            Comece a viver com mais propósito.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

