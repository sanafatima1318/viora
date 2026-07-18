import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function AdminDashboard() {
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="min-h-screen bg-[var(--background)] p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-serif text-3xl text-[var(--color-gold-500)] mb-8">Admin Dashboard</h1>
        
        <div className="bg-[var(--color-burgundy-800)] border border-[var(--color-gold-500)]/30 rounded p-6">
          <h2 className="font-serif text-xl text-[var(--color-cream)] mb-6">Recent Leads</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-[var(--color-cream)]/80">
              <thead className="text-xs uppercase text-[var(--color-gold-500)] border-b border-[var(--color-gold-500)]/30">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Est. Cost</th>
                </tr>
              </thead>
              <tbody>
                {leads.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-4 text-center">No leads found.</td>
                  </tr>
                ) : (
                  leads.map((lead) => (
                    <tr key={lead.id} className="border-b border-[var(--color-gold-500)]/10 hover:bg-[var(--color-burgundy-900)]">
                      <td className="px-4 py-3">{lead.name}</td>
                      <td className="px-4 py-3">{lead.email}</td>
                      <td className="px-4 py-3">{lead.roomType || 'Contact'}</td>
                      <td className="px-4 py-3">{new Date(lead.createdAt).toLocaleDateString()}</td>
                      <td className="px-4 py-3">{lead.estimatedCost ? `₹${lead.estimatedCost}` : '-'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
