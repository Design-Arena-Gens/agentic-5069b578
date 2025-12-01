export default function Home() {
  const services = [
    {
      name: "Vietnam-Visa.com",
      provider: "Vietnam Discovery Travel",
      reputation: "Highly Reputable",
      established: "2007",
      rating: "4.5/5",
      services: [
        {
          type: "Visa Stamping Fast Track",
          price: "$28-37",
          details: "Daytime: $28-30 | Night: $35-37",
          description: "Assistance with visa stamping only"
        },
        {
          type: "Immigration Fast Track",
          price: "$28-37",
          details: "Daytime: $28-30 | Night: $35-37",
          description: "Skip immigration queues"
        },
        {
          type: "Visa + Immigration Fast Track",
          price: "$50-57",
          details: "Daytime: $50 | Night: $57",
          description: "Combined service for both procedures"
        },
        {
          type: "Full Fast Track",
          price: "$61-72",
          details: "Daytime: $61-65 | Night: $68-72",
          description: "Complete VIP service with meet & greet, luggage assistance"
        },
        {
          type: "CIP Ultra-Premium",
          price: "$270-285",
          details: "Premium lounge access & full concierge",
          description: "Highest tier with private lounge and premium amenities"
        }
      ],
      contact: {
        us: "+1.341.999.4099",
        vietnam: "+84.968.927.099",
        email: "info@vietnam-visa.com",
        website: "vietnam-visa.com"
      },
      pros: [
        "Established company since 2007",
        "Group discounts available",
        "Multiple service tiers",
        "24/7 customer support"
      ]
    },
    {
      name: "Klook",
      provider: "International Booking Platform",
      reputation: "Trusted Platform",
      rating: "4.5/5",
      services: [
        {
          type: "Fast Track Service",
          price: "$25-35",
          details: "Platform pricing varies",
          description: "Immigration fast-track via major booking platform"
        }
      ],
      contact: {
        website: "klook.com"
      },
      pros: [
        "Trusted international platform",
        "Easy online booking",
        "Customer reviews available",
        "Multiple payment options"
      ]
    },
    {
      name: "Vietnam Fast Track Service",
      provider: "Specialized Fast Track Provider",
      reputation: "Reputable Specialist",
      rating: "4.5/5",
      services: [
        {
          type: "Standard Fast Track",
          price: "$30-45",
          details: "Varies by time and group size",
          description: "Professional immigration assistance"
        }
      ],
      contact: {
        website: "vietnamfasttrackservice.com"
      },
      pros: [
        "Specialized in fast-track services",
        "Professional staff",
        "Time savings: 10-20 minutes vs 1-2 hours"
      ]
    },
    {
      name: "Traveloka",
      provider: "Southeast Asian Booking Platform",
      reputation: "Trusted Platform",
      rating: "4.5/5",
      services: [
        {
          type: "VIP Fast Track",
          price: "$22-35",
          details: "AU$22+ (~$15 USD)",
          description: "Budget-friendly option via Traveloka"
        }
      ],
      contact: {
        website: "traveloka.com"
      },
      pros: [
        "Competitive pricing",
        "Popular in Southeast Asia",
        "User-friendly platform"
      ]
    }
  ];

  const keyBenefits = [
    {
      title: "Time Savings",
      description: "Reduce wait from 1-2 hours to just 10-20 minutes",
      icon: "⏱️"
    },
    {
      title: "Dedicated Staff",
      description: "Personal assistant guides you through all checkpoints",
      icon: "👤"
    },
    {
      title: "Skip Queues",
      description: "Use dedicated fast-track lanes for immigration",
      icon: "🚀"
    },
    {
      title: "Stress-Free",
      description: "Especially valuable during peak seasons (Christmas, New Year, Tet)",
      icon: "😌"
    }
  ];

  const recommendedFor = [
    "First/Business class passengers",
    "Families with children or elderly",
    "Pregnant women",
    "First-time travelers to Vietnam",
    "Travelers with tight connections",
    "Anyone arriving during peak seasons"
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
        <header style={{ textAlign: 'center', marginBottom: '50px', color: 'white' }}>
          <h1 style={{ fontSize: '3em', marginBottom: '10px', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>
            ✈️ SGN Fast Track Immigration Services
          </h1>
          <p style={{ fontSize: '1.3em', opacity: 0.9 }}>
            Tan Son Nhat Airport (Ho Chi Minh City) - Complete Guide 2025
          </p>
        </header>

        {/* Key Benefits Section */}
        <section style={{ marginBottom: '50px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            {keyBenefits.map((benefit, idx) => (
              <div key={idx} style={{
                background: 'white',
                padding: '25px',
                borderRadius: '15px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '3em', marginBottom: '10px' }}>{benefit.icon}</div>
                <h3 style={{ color: '#667eea', marginBottom: '10px' }}>{benefit.title}</h3>
                <p style={{ color: '#555', lineHeight: '1.6' }}>{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Services Comparison */}
        <section style={{ marginBottom: '50px' }}>
          <h2 style={{ color: 'white', fontSize: '2.5em', marginBottom: '30px', textAlign: 'center' }}>
            Most Reputable Services
          </h2>

          {services.map((service, idx) => (
            <div key={idx} style={{
              background: 'white',
              borderRadius: '20px',
              padding: '30px',
              marginBottom: '30px',
              boxShadow: '0 15px 40px rgba(0,0,0,0.2)'
            }}>
              <div style={{ borderBottom: '3px solid #667eea', paddingBottom: '20px', marginBottom: '25px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <h3 style={{ fontSize: '2em', color: '#333', margin: '0 0 5px 0' }}>{service.name}</h3>
                    <p style={{ color: '#666', margin: '0', fontSize: '1.1em' }}>{service.provider}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      background: '#667eea',
                      color: 'white',
                      padding: '8px 16px',
                      borderRadius: '25px',
                      display: 'inline-block',
                      marginBottom: '5px'
                    }}>
                      {service.reputation}
                    </div>
                    {service.rating && (
                      <div style={{ color: '#f59e0b', fontSize: '1.3em', fontWeight: 'bold' }}>
                        ⭐ {service.rating}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Service Tiers */}
              <div style={{ marginBottom: '25px' }}>
                <h4 style={{ color: '#667eea', fontSize: '1.4em', marginBottom: '15px' }}>Service Options:</h4>
                <div style={{ display: 'grid', gap: '15px' }}>
                  {service.services.map((tier, tidx) => (
                    <div key={tidx} style={{
                      background: '#f8f9fa',
                      padding: '20px',
                      borderRadius: '10px',
                      borderLeft: '4px solid #667eea'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap', gap: '10px' }}>
                        <div style={{ flex: 1 }}>
                          <h5 style={{ color: '#333', fontSize: '1.2em', margin: '0 0 8px 0' }}>{tier.type}</h5>
                          <p style={{ color: '#666', margin: '0 0 8px 0', fontSize: '0.95em' }}>{tier.description}</p>
                          <p style={{ color: '#888', margin: '0', fontSize: '0.9em', fontStyle: 'italic' }}>{tier.details}</p>
                        </div>
                        <div style={{
                          background: '#667eea',
                          color: 'white',
                          padding: '10px 20px',
                          borderRadius: '10px',
                          fontSize: '1.4em',
                          fontWeight: 'bold',
                          whiteSpace: 'nowrap'
                        }}>
                          {tier.price}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pros */}
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ color: '#667eea', fontSize: '1.3em', marginBottom: '10px' }}>✓ Key Advantages:</h4>
                <ul style={{ margin: 0, paddingLeft: '20px', color: '#555' }}>
                  {service.pros.map((pro, pidx) => (
                    <li key={pidx} style={{ marginBottom: '8px', lineHeight: '1.6' }}>{pro}</li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div style={{
                background: '#f0f4ff',
                padding: '15px 20px',
                borderRadius: '10px',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '20px',
                alignItems: 'center'
              }}>
                <strong style={{ color: '#667eea' }}>Contact:</strong>
                {service.contact.website && (
                  <span style={{ color: '#555' }}>🌐 {service.contact.website}</span>
                )}
                {service.contact.email && (
                  <span style={{ color: '#555' }}>📧 {service.contact.email}</span>
                )}
                {service.contact.us && (
                  <span style={{ color: '#555' }}>📞 US: {service.contact.us}</span>
                )}
                {service.contact.vietnam && (
                  <span style={{ color: '#555' }}>📞 VN: {service.contact.vietnam}</span>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* Recommended For */}
        <section style={{
          background: 'white',
          borderRadius: '20px',
          padding: '40px',
          marginBottom: '50px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.2)'
        }}>
          <h2 style={{ color: '#667eea', fontSize: '2em', marginBottom: '20px', textAlign: 'center' }}>
            Who Should Use Fast Track?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px' }}>
            {recommendedFor.map((rec, idx) => (
              <div key={idx} style={{
                background: '#f0f4ff',
                padding: '15px 20px',
                borderRadius: '10px',
                borderLeft: '4px solid #667eea',
                color: '#555',
                fontSize: '1.05em'
              }}>
                ✓ {rec}
              </div>
            ))}
          </div>
        </section>

        {/* Price Summary */}
        <section style={{
          background: 'rgba(255,255,255,0.95)',
          borderRadius: '20px',
          padding: '40px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.2)',
          marginBottom: '40px'
        }}>
          <h2 style={{ color: '#667eea', fontSize: '2em', marginBottom: '20px', textAlign: 'center' }}>
            💰 Price Summary
          </h2>
          <div style={{ fontSize: '1.1em', color: '#555', lineHeight: '2' }}>
            <div style={{ marginBottom: '15px' }}>
              <strong style={{ color: '#667eea' }}>Budget Option:</strong> $22-30 (Basic immigration fast-track)
            </div>
            <div style={{ marginBottom: '15px' }}>
              <strong style={{ color: '#667eea' }}>Standard:</strong> $30-45 (Immigration + meet & greet)
            </div>
            <div style={{ marginBottom: '15px' }}>
              <strong style={{ color: '#667eea' }}>Premium:</strong> $61-72 (Full service with luggage assistance)
            </div>
            <div>
              <strong style={{ color: '#667eea' }}>Ultra-Premium CIP:</strong> $270-285 (Private lounge + full concierge)
            </div>
          </div>
          <p style={{
            marginTop: '25px',
            padding: '20px',
            background: '#fff3cd',
            borderRadius: '10px',
            color: '#856404',
            borderLeft: '4px solid #ffc107'
          }}>
            <strong>💡 Note:</strong> Night rates (typically arrivals after 10 PM) add $7-8. Group discounts available for 3+ passengers.
          </p>
        </section>

        {/* Footer */}
        <footer style={{ textAlign: 'center', color: 'white', opacity: 0.9, fontSize: '0.95em' }}>
          <p>Information current as of December 2025 • Prices in USD</p>
          <p>Always verify current rates when booking as prices may vary by season and demand</p>
        </footer>
      </div>
    </div>
  );
}
