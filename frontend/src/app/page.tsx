import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import RideCard from '@/components/RideCard'
import HowItWorks from '@/components/HowItWorks'
import Footer from '@/components/Footer'

const popularRides = [
  {
    id: '1',
    driverName: 'Maria A.',
    driverInitials: 'MA',
    driverRating: 4.9,
    driverReviews: 127,
    origin: 'São Paulo, SP',
    destination: 'Campinas, SP',
    date: '23 Mai, 08:00',
    price: 45,
    seats: 3,
    color: 'green' as const,
  },
  {
    id: '2',
    driverName: 'João S.',
    driverInitials: 'JS',
    driverRating: 4.7,
    driverReviews: 89,
    origin: 'São Paulo, SP',
    destination: 'Rio de Janeiro, RJ',
    date: '24 Mai, 06:00',
    price: 120,
    seats: 2,
    color: 'amber' as const,
  },
  {
    id: '3',
    driverName: 'Ana L.',
    driverInitials: 'AL',
    driverRating: 5.0,
    driverReviews: 203,
    origin: 'Belo Horizonte, MG',
    destination: 'Ouro Preto, MG',
    date: '25 Mai, 09:00',
    price: 35,
    seats: 4,
    color: 'purple' as const,
  },
]

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      {/* Popular Rides */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 font-display">Caronas populares</h2>
            <p className="text-gray-500 mt-1">As viagens mais procuradas da semana</p>
          </div>
          <a href="/search" className="text-primary-500 font-semibold hover:underline">
            Ver todas →
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularRides.map((ride) => (
            <RideCard key={ride.id} {...ride} />
          ))}
        </div>
      </section>

      <HowItWorks />
      <Footer />
    </>
  )
}
