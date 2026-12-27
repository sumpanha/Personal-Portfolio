import {
  ArrowRight,
  BookOpen,
  Database,
  GraduationCap,
  Layers,
  Server,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Users,
} from 'lucide-react'

function EdunityVisual() {
  const pillars = [
    { label: 'COURSES', value: 'Free', tone: 'text-[var(--pv-accent)]' },
    { label: 'STUDY HUB', value: 'Open', tone: 'text-[var(--pv-accent-2)]' },
    { label: 'ACCESS', value: '100%', tone: 'text-[var(--pv-text)]' },
  ]
  return (
    <div className="pv-shell p-4">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="flex items-center gap-1.5 font-semibold text-[var(--pv-accent)]">
          <GraduationCap size={13} /> EDUNITY · REANCIRCLE
        </span>
        <span className="pv-pill text-[9px] text-[var(--pv-accent-2)]">
          Free Forever
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {pillars.map((item) => (
          <div key={item.label} className="pv-box p-2">
            <p className="font-mono text-[8px] text-[var(--pv-muted)]">{item.label}</p>
            <p className={`mt-0.5 font-display text-xs font-semibold ${item.tone}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] text-[var(--pv-muted)]">
        <span className="inline-flex items-center gap-1 text-[var(--pv-text)]">
          <BookOpen size={10} className="text-[var(--pv-accent-2)]" /> Learn Everything Free
        </span>
        <span className="text-[var(--pv-accent)]">Student Community</span>
      </div>
    </div>
  )
}

function BankApiVisual() {
  return (
    <div className="pv-shell p-4">
      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--pv-muted)]">
        <span className="flex items-center gap-1.5 text-[var(--pv-accent)]">
          <ShieldCheck size={12} /> CORE BANKING FLOW
        </span>
        <span>Java · OOP</span>
      </div>

      <div className="flex items-center justify-between gap-1.5 px-0.5">
        <div className="pv-box flex flex-col items-center gap-1 px-2.5 py-2 text-center">
          <Users size={13} className="text-[var(--pv-accent-2)]" />
          <span className="font-mono text-[9px] text-[var(--pv-muted)]">Account</span>
        </div>

        <ArrowRight size={12} className="shrink-0 text-[var(--pv-accent)]" />

        <div className="pv-box-strong flex flex-col items-center gap-1 px-2.5 py-2 text-center">
          <Server size={13} className="text-[var(--pv-accent)]" />
          <span className="font-mono text-[9px] font-medium text-[var(--pv-text)]">
            Ledger API
          </span>
        </div>

        <ArrowRight size={12} className="shrink-0 text-[var(--pv-accent-2)]" />

        <div className="pv-box flex flex-col items-center gap-1 px-2.5 py-2 text-center">
          <Database size={13} className="text-[var(--pv-accent-2)]" />
          <span className="font-mono text-[9px] text-[var(--pv-muted)]">Oracle DB</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 font-mono text-[9px]">
        <span className="rounded bg-[color-mix(in_srgb,var(--pv-accent)_18%,transparent)] px-1.5 py-0.5 text-[var(--pv-accent)]">
          DEPOSIT
        </span>
        <span className="rounded bg-[color-mix(in_srgb,var(--pv-accent-2)_18%,transparent)] px-1.5 py-0.5 text-[var(--pv-accent-2)]">
          WITHDRAW
        </span>
        <span className="rounded bg-[color-mix(in_srgb,var(--pv-gold)_22%,transparent)] px-1.5 py-0.5 text-[var(--pv-gold)]">
          TRANSFER
        </span>
      </div>
    </div>
  )
}

function EcommerceVisual() {
  const products = [
    { name: 'Hoodie Pro', price: '$29' },
    { name: 'Keycap Set', price: '$18' },
    { name: 'Desk Mat', price: '$14' },
  ]
  return (
    <div className="pv-shell p-4">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="flex items-center gap-1.5 text-[var(--pv-text)]">
          <ShoppingBag size={12} className="text-[var(--pv-accent-2)]" /> Full-Stack Store
        </span>
        <span className="pv-pill text-[9px] text-[var(--pv-accent)]">
          <ShoppingCart size={10} /> Cart (3)
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {products.map((item) => (
          <div key={item.name} className="pv-box p-1.5">
            <div
              className="h-7 w-full rounded"
              style={{
                background:
                  'linear-gradient(135deg, color-mix(in srgb, var(--pv-accent) 42%, transparent), color-mix(in srgb, var(--pv-accent-2) 38%, transparent))',
              }}
            />
            <p className="mt-1 truncate font-mono text-[8px] text-[var(--pv-muted)]">
              {item.name}
            </p>
            <p className="font-mono text-[8.5px] font-semibold text-[var(--pv-accent)]">
              {item.price}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] text-[var(--pv-muted)]">
        <span>Catalog · Cart · Checkout</span>
        <span className="text-[var(--pv-accent)]">REST + SQL</span>
      </div>
    </div>
  )
}

function HotelErdVisual() {
  return (
    <div className="pv-shell p-4">
      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--pv-muted)]">
        <span className="flex items-center gap-1.5 text-[var(--pv-accent-2)]">
          <Database size={12} /> MYSQL SCHEMA (3NF)
        </span>
        <span>ERD</span>
      </div>

      <div className="grid grid-cols-3 items-center gap-1.5 font-mono text-[8.5px]">
        <div className="pv-box p-2">
          <div className="border-b border-[var(--pv-border)] pb-1 font-semibold text-[var(--pv-accent)]">
            guests
          </div>
          <div className="mt-1 text-[var(--pv-muted)]">PK guest_id</div>
          <div className="text-[var(--pv-muted)]">full_name</div>
        </div>

        <div className="pv-box-strong p-2">
          <div className="border-b border-[var(--pv-border)] pb-1 font-semibold text-[var(--pv-accent-2)]">
            bookings
          </div>
          <div className="mt-1 text-[var(--pv-text)]">FK guest_id</div>
          <div className="text-[var(--pv-text)]">FK room_id</div>
        </div>

        <div className="pv-box p-2">
          <div className="border-b border-[var(--pv-border)] pb-1 font-semibold text-[var(--pv-accent-2)]">
            rooms
          </div>
          <div className="mt-1 text-[var(--pv-muted)]">PK room_id</div>
          <div className="text-[var(--pv-muted)]">price_night</div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] text-[var(--pv-muted)]">
        <span>1:N Foreign Keys</span>
        <span className="text-[var(--pv-accent)]">Normalized SQL</span>
      </div>
    </div>
  )
}

function StudentUiVisual() {
  const rows = [
    { id: 'SE-01', name: 'Dara S.', status: 'Active' },
    { id: 'SE-02', name: 'Vathana K.', status: 'Active' },
    { id: 'SE-03', name: 'Srey P.', status: 'Enrolled' },
  ]
  return (
    <div className="pv-shell p-4">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="flex items-center gap-1.5 text-[var(--pv-accent-2)]">
          <Layers size={12} /> Student Directory
        </span>
        <span className="text-[var(--pv-muted)]">React UI</span>
      </div>

      <div className="space-y-1.5">
        {rows.map((row) => (
          <div
            key={row.id}
            className="pv-box flex items-center justify-between px-2.5 py-1 font-mono text-[9.5px]"
          >
            <div className="flex items-center gap-2">
              <span className="text-[var(--pv-accent-2)]">{row.id}</span>
              <span className="text-[var(--pv-text)]">{row.name}</span>
            </div>
            <span className="rounded bg-[color-mix(in_srgb,var(--pv-accent)_18%,transparent)] px-1.5 py-0.5 text-[8.5px] text-[var(--pv-accent)]">
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProjectVisual({ visual, image, alt }) {
  if (visual === 'image' && image) {
    return (
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    )
  }

  switch (visual) {
    case 'edunity':
      return <EdunityVisual />
    case 'bank-api':
      return <BankApiVisual />
    case 'ecommerce':
      return <EcommerceVisual />
    case 'hotel-erd':
      return <HotelErdVisual />
    case 'student-ui':
      return <StudentUiVisual />
    default:
      return <BankApiVisual />
  }
}

export default ProjectVisual
