import React from 'react'
import ScrollSection from '../components/ui/ScrollSection'
import AnimatedElement from '../components/ui/AnimatedElement'
import SectionHeader from '../components/ui/SectionHeader'
import ArtistCard from '../components/cards/ArtistCard'

const ArtistsSection = () => {
  const allArtists = [
    {
      id: 1,
      name: 'Abhiram',
      specialization: 'Fineline, Geometric, Black & Grey',
      philosophy: 'Every line tells a story. I believe in creating tattoos that are not just art, but meaningful expressions of identity.',
      image: '/assets/images/artists/abhi.jpeg',
      instagram: 'https://instagram.com/abhiram__099'
    },
    {
      id: 2,
      name: 'Abhilash',
      specialization: 'Color, Portrait, Realism, Dot work',
      philosophy: 'Precision meets artistry. My work focuses on delicate details and vibrant colors that stand the test of time.',
      image: '/assets/images/artists/abhilash.jpeg',
      instagram: 'https://instagram.com/abhi.ink.tattoos'
    },
    {
      id: 3,
      name: 'Naveen Kumar',
      specialization: 'Minimalistic, Realism, Portrait, Watercolor',
      philosophy: 'My work is a reflection of my journey, a story of growth and transformation.',
      image: '/assets/images/artists/naveen.jpeg',
      instagram: 'https://instagram.com/naviii_08_'
    }
  ]

  return (
    <ScrollSection id="artists" className="py-section px-4 sm:px-6 lg:px-8 bg-darker">
      <div className="max-w-7xl mx-auto">
        <AnimatedElement animation="fadeInUp" delay={0.1}>
          <SectionHeader 
            title="Our Artists" 
            subtitle="Meet the Team"
          />
        </AnimatedElement>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {allArtists.map((artist, index) => (
            <AnimatedElement 
              key={artist.id}
              animation={index % 2 === 0 ? "slideInLeft" : "slideInRight"}
              delay={0.2 + (index * 0.15)}
              className="hover-lift"
            >
              <ArtistCard artist={artist} />
            </AnimatedElement>
          ))}
        </div>
      </div>
    </ScrollSection>
  )
}

export default ArtistsSection
