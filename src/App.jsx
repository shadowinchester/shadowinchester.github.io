import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Star, CheckCircle, Users, BookOpen, TrendingUp, ArrowRight } from 'lucide-react'
import './App.css'

// Importando as imagens
import capaImg from './assets/capa.png'
import introducaoImg from './assets/introducao.png'
import abordagensImg from './assets/abordagens_cordiais.png'
import posturaImg from './assets/postura_comportamento.png'
import lidandoImg from './assets/lidando_com_pessoas.png'
import conclusaoImg from './assets/conclusao.png'

function App() {
  const [showBuyButton, setShowBuyButton] = useState(false)
  const { scrollY } = useScroll()
  
  // Transformações parallax
  const y1 = useTransform(scrollY, [0, 1000], [0, -200])
  const y2 = useTransform(scrollY, [0, 1000], [0, -100])
  const y3 = useTransform(scrollY, [0, 1000], [0, -50])

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight
      
      // Mostrar botão após 3 seções (aproximadamente 3 * altura da janela)
      if (scrollPosition > windowHeight * 2.5) {
        setShowBuyButton(true)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const benefits = [
    "Aprenda sem experiência prévia",
    "Técnicas de atendimento profissional",
    "Como lidar com situações desafiadoras",
    "Dicas para conseguir freelances",
    "Estratégias de comunicação eficaz",
    "Postura e comportamento adequados"
  ]

  const testimonials = [
    {
      name: "Maria Silva",
      text: "Consegui meu primeiro freelance em apenas 2 semanas após ler o guia!",
      rating: 5
    },
    {
      name: "João Santos",
      text: "As dicas de postura e comunicação fizeram toda a diferença no meu trabalho.",
      rating: 5
    },
    {
      name: "Ana Costa",
      text: "Recomendo para qualquer pessoa que quer trabalhar em bares e restaurantes.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Seção Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black z-10"></div>
          <img 
            src={capaImg} 
            alt="Capa do Guia" 
            className="w-full h-full object-cover opacity-60"
          />
        </motion.div>
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent"
          >
            Sua Oportunidade Começa Agora!
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xl md:text-2xl mb-8 text-gray-300"
          >
            Guia Completo para Atendentes de Excelência em Bares e Restaurantes
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 text-sm md:text-base"
          >
            <span className="bg-orange-500/20 px-4 py-2 rounded-full border border-orange-500/30">
              ✨ Mesmo sem experiência
            </span>
            <span className="bg-orange-500/20 px-4 py-2 rounded-full border border-orange-500/30">
              🚀 Resultados rápidos
            </span>
            <span className="bg-orange-500/20 px-4 py-2 rounded-full border border-orange-500/30">
              💰 Renda extra garantida
            </span>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <div className="animate-bounce">
            <ArrowRight className="w-6 h-6 rotate-90 text-orange-400" />
          </div>
        </motion.div>
      </section>

      {/* Seção Problema */}
      <section className="relative py-20 px-4">
        <motion.div 
          style={{ y: y2 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={introducaoImg} 
            alt="Atendente recebendo clientes" 
            className="w-full h-full object-cover opacity-20"
          />
        </motion.div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Cansado de Procurar Emprego?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              O mercado de bares e restaurantes está fervilhando e precisa de pessoas como você! 
              Mas sem experiência, como conseguir sua primeira oportunidade?
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-900/50 p-6 rounded-lg border border-gray-700"
            >
              <Users className="w-12 h-12 text-orange-400 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Falta de Experiência</h3>
              <p className="text-gray-400">
                Você quer trabalhar, mas não sabe por onde começar sem experiência prévia.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-900/50 p-6 rounded-lg border border-gray-700"
            >
              <TrendingUp className="w-12 h-12 text-orange-400 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Insegurança</h3>
              <p className="text-gray-400">
                Não sabe como se comportar, o que falar ou como lidar com clientes.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-gray-900/50 p-6 rounded-lg border border-gray-700"
            >
              <BookOpen className="w-12 h-12 text-orange-400 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Falta de Orientação</h3>
              <p className="text-gray-400">
                Não tem ninguém para te ensinar os segredos do atendimento de excelência.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Seção Solução */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-black to-gray-900">
        <motion.div 
          style={{ y: y3 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={abordagensImg} 
            alt="Sorriso e contato visual" 
            className="w-full h-full object-cover opacity-15"
          />
        </motion.div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              A Solução Está Aqui!
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Nosso guia completo te ensina tudo o que você precisa saber para se tornar 
              um atendente de excelência, mesmo sem experiência prévia.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold mb-6 text-white">
                O que você vai aprender:
              </h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                    <span className="text-gray-300">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img 
                src={posturaImg} 
                alt="Postura profissional" 
                className="rounded-lg shadow-lg"
              />
              <img 
                src={lidandoImg} 
                alt="Lidando com pessoas" 
                className="rounded-lg shadow-lg"
              />
              <img 
                src={conclusaoImg} 
                alt="Equipe comemorando" 
                className="rounded-lg shadow-lg col-span-2"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Seção Depoimentos */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Veja o que nossos leitores dizem
            </h2>
            <p className="text-xl text-gray-300">
              Pessoas reais que transformaram suas vidas com nosso guia
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-black/50 p-6 rounded-lg border border-gray-700"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <p className="text-orange-400 font-semibold">- {testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Botão de Compra Flutuante */}
      {showBuyButton && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <button className="buy-button text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2">
            <span>Quero o Guia Agora!</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      )}

      {/* CTA Final */}
      <section className="py-20 px-4 bg-gradient-to-t from-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              Sua Jornada para a Excelência Começa Agora!
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Não deixe a falta de experiência te parar. Transforme sua vida profissional hoje mesmo!
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="buy-button text-white font-bold py-6 px-12 rounded-full text-xl shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center space-x-3"
            >
              <span>Adquirir o Guia Completo</span>
              <ArrowRight className="w-6 h-6" />
            </motion.button>
            
            <p className="text-sm text-gray-400 mt-4">
              💳 Pagamento seguro • 📱 Acesso imediato • 🎯 Garantia de satisfação
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default App

