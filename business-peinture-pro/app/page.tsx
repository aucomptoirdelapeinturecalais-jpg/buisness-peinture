'use client'

import { useMemo, useState } from 'react'

type Client = {
  id: number
  name: string
  type: 'pro' | 'particulier'
  job: string
  city: string
  phone: string
  email: string
  status: string
  lastContact: string
  note: string
}

const initialClients: Client[] = [
  {
    id: 1,
    name: 'Entreprise Dupont',
    type: 'pro',
    job: 'Peintre',
    city: 'Calais',
    phone: '06 00 00 00 00',
    email: 'dupont@mail.com',
    status: 'Actif',
    lastContact: '10/03/2026',
    note: 'Intéressé par peinture extérieure',
  },
  {
    id: 2,
    name: 'Menuiserie Martin',
    type: 'pro',
    job: 'Ébéniste',
    city: 'Saint-Omer',
    phone: '06 11 11 11 11',
    email: 'martin@mail.com',
    status: 'À relancer',
    lastContact: '18/02/2026',
    note: 'Client sensible aux promos abrasifs',
  },
  {
    id: 3,
    name: 'Julie Bernard',
    type: 'particulier',
    job: '-',
    city: 'Calais',
    phone: '06 22 22 22 22',
    email: 'julie@mail.com',
    status: 'Prospect',
    lastContact: '02/04/2026',
    note: 'Projet peinture intérieure salon',
  },
]

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="card stat-card">
      <div className="muted">{label}</div>
      <div className="stat-value">{value}</div>
    </div>
  )
}

function Badge({ type }: { type: 'pro' | 'particulier' }) {
  return <span className={`badge ${type}`}>{type === 'pro' ? 'Pro' : 'Particulier'}</span>
}

export default function App() {
  const [page, setPage] = useState<'dashboard' | 'clients' | 'client' | 'promotions' | 'campaigns'>('dashboard')
  const [selectedClientId, setSelectedClientId] = useState<number>(1)
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState<'all' | 'pro' | 'particulier'>('all')
  const [campaignType, setCampaignType] = useState<'email' | 'sms'>('email')
  const [campaignMessage, setCampaignMessage] = useState('')

  const clients = initialClients
  const selectedClient = clients.find((c) => c.id === selectedClientId)

  const filteredClients = useMemo(() => {
    return clients.filter((c) => {
      const matchesType = filterType === 'all' ? true : c.type === filterType
      const term = search.toLowerCase()
      const matchesSearch =
        c.name.toLowerCase().includes(term) ||
        c.job.toLowerCase().includes(term) ||
        c.city.toLowerCase().includes(term) ||
        c.email.toLowerCase().includes(term)
      return matchesType && matchesSearch
    })
  }, [clients, filterType, search])

  const proCount = clients.filter((c) => c.type === 'pro').length
  const particulierCount = clients.filter((c) => c.type === 'particulier').length
  const relances = clients.filter((c) => c.status === 'À relancer').length

  const navigate = (nextPage: typeof page, clientId?: number) => {
    setPage(nextPage)
    if (clientId) setSelectedClientId(clientId)
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-kicker">CRM magasin</div>
          <h1>Business Peinture Pro</h1>
          <p>Prototype commercial</p>
        </div>

        <nav className="nav">
          <button className={page === 'dashboard' ? 'nav-btn active' : 'nav-btn'} onClick={() => navigate('dashboard')}>Tableau de bord</button>
          <button className={page === 'clients' ? 'nav-btn active' : 'nav-btn'} onClick={() => navigate('clients')}>Clients</button>
          <button className={page === 'promotions' ? 'nav-btn active' : 'nav-btn'} onClick={() => navigate('promotions')}>Promotions</button>
          <button className={page === 'campaigns' ? 'nav-btn active' : 'nav-btn'} onClick={() => navigate('campaigns')}>Campagnes</button>
          <button className={page === 'client' ? 'nav-btn active' : 'nav-btn'} onClick={() => navigate('client', 1)}>Fiche client</button>
        </nav>
      </aside>

      <main className="content">
        {page === 'dashboard' && (
          <section className="section-grid">
            <div className="section-header">
              <div>
                <h2>Tableau de bord</h2>
                <p>Application commerciale — Au Comptoir de la Peinture</p>
              </div>
              <div className="header-actions">
                <button className="btn primary" onClick={() => navigate('campaigns')}>Nouvelle campagne</button>
                <button className="btn" onClick={() => navigate('clients')}>Voir les clients</button>
              </div>
            </div>

            <div className="stats-grid">
              <StatCard label="Clients" value={clients.length} />
              <StatCard label="Pros" value={proCount} />
              <StatCard label="Particuliers" value={particulierCount} />
              <StatCard label="Relances" value={relances} />
            </div>

            <div className="two-col">
              <div className="card">
                <h3>Actions rapides</h3>
                <div className="button-wrap">
                  <button className="btn">Importer Excel</button>
                  <button className="btn">Créer promotion</button>
                  <button className="btn">Campagne Email</button>
                  <button className="btn">Campagne SMS</button>
                </div>
              </div>

              <div className="card">
                <h3>Relances prioritaires</h3>
                <div className="stack">
                  {clients.filter((c) => c.status === 'À relancer').map((client) => (
                    <div key={client.id} className="list-item">
                      <div>
                        <div className="item-title">{client.name}</div>
                        <div className="muted small">{client.job} — dernier contact {client.lastContact}</div>
                      </div>
                      <button className="btn small-btn" onClick={() => navigate('client', client.id)}>Ouvrir</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'clients' && (
          <section className="section-grid">
            <div className="section-header">
              <div>
                <h2>Clients</h2>
                <p>Recherche et filtres Pro / Particulier</p>
              </div>
              <button className="btn primary">+ Ajouter un client</button>
            </div>

            <div className="toolbar">
              <input
                className="input"
                placeholder="Rechercher nom, métier, ville, email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="button-wrap">
                <button className={filterType === 'all' ? 'btn primary' : 'btn'} onClick={() => setFilterType('all')}>Tous</button>
                <button className={filterType === 'pro' ? 'btn primary' : 'btn'} onClick={() => setFilterType('pro')}>Pros</button>
                <button className={filterType === 'particulier' ? 'btn primary' : 'btn'} onClick={() => setFilterType('particulier')}>Particuliers</button>
              </div>
            </div>

            <div className="card table-card">
              <table>
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Type</th>
                    <th>Métier</th>
                    <th>Ville</th>
                    <th>Dernier contact</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredClients.map((client) => (
                    <tr key={client.id}>
                      <td>{client.name}</td>
                      <td><Badge type={client.type} /></td>
                      <td>{client.job}</td>
                      <td>{client.city}</td>
                      <td>{client.lastContact}</td>
                      <td className="right"><button className="btn small-btn" onClick={() => navigate('client', client.id)}>Voir</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {page === 'client' && selectedClient && (
          <section className="section-grid">
            <div className="section-header">
              <div>
                <div className="inline-title">
                  <h2>Fiche client</h2>
                  <Badge type={selectedClient.type} />
                </div>
                <p>{selectedClient.name} — {selectedClient.job}</p>
              </div>
              <div className="header-actions">
                <button className="btn primary">Envoyer Email</button>
                <button className="btn">Envoyer SMS</button>
                <button className="btn">Planifier relance</button>
              </div>
            </div>

            <div className="two-col">
              <div className="card">
                <h3>Informations</h3>
                <div className="detail-list">
                  <p><strong>Téléphone :</strong> {selectedClient.phone}</p>
                  <p><strong>Email :</strong> {selectedClient.email}</p>
                  <p><strong>Ville :</strong> {selectedClient.city}</p>
                  <p><strong>Statut :</strong> {selectedClient.status}</p>
                </div>
              </div>

              <div className="card">
                <h3>Suivi commercial</h3>
                <div className="detail-list">
                  <p><strong>Dernier contact :</strong> {selectedClient.lastContact}</p>
                  <p><strong>Note :</strong> {selectedClient.note}</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'promotions' && (
          <section className="section-grid">
            <div>
              <h2>Promotions</h2>
              <p>Préparer vos offres saisonnières et métier</p>
            </div>
            <div className="card form-card">
              <input className="input" placeholder="Titre de la promotion" />
              <input className="input" placeholder="Cible (ex : Peintres pros Calais)" />
              <textarea className="textarea" placeholder="Texte de l'offre..." />
              <div className="button-wrap">
                <button className="btn primary">Enregistrer brouillon</button>
                <button className="btn">Créer campagne</button>
              </div>
            </div>
          </section>
        )}

        {page === 'campaigns' && (
          <section className="section-grid">
            <div>
              <h2>Nouvelle campagne</h2>
              <p>Préparer un envoi Email ou SMS</p>
            </div>
            <div className="card form-card">
              <input className="input" placeholder="Nom de la campagne" />
              <select className="input" value={campaignType} onChange={(e) => setCampaignType(e.target.value as 'email' | 'sms')}>
                <option value="email">Email</option>
                <option value="sms">SMS</option>
              </select>
              <textarea
                className="textarea"
                placeholder={campaignType === 'email' ? 'Rédigez votre email...' : 'Rédigez votre SMS...'}
                value={campaignMessage}
                onChange={(e) => setCampaignMessage(e.target.value)}
              />
              <div className="button-wrap">
                <button className="btn primary">Envoyer maintenant</button>
                <button className="btn">Programmer</button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
