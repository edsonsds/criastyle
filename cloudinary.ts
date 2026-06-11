'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

type Product = {
  id: string; name: string; slug: string; price: number; pricePromo: number | null
  images: { url: string; isCover: boolean }[]
}
type Category = { id: string; name: string; slug: string; description: string | null; icon: string | null }
type Banner = { title: string; subtitle: string | null; text: string | null; buttonText: string | null; buttonUrl: string | null; imageUrl: string } | null

interface CartItem { id: string; name: string; price: number; emoji: string; qty: number }

const CATEGORY_ICONS: Record<string, string> = {
  'bones': '🧢', 'camisetas': '👕', 'oculos': '🕶️', 'acessorios': '💎',
}

export default function StorePage({ products, categories, banner }: {
  products: Product[]; categories: Category[]; banner: Banner
}) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(false)

  const cartCount = cart.reduce((a, i) => a + i.qty, 0)
  const cartTotal = cart.reduce((a, i) => a + i.price * i.qty, 0)

  function addToCart(product: Product) {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id)
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { id: product.id, name: product.name, price: product.pricePromo || product.price, emoji: '👕', qty: 1 }]
    })
    setToast(true)
    setTimeout(() => setToast(false), 2000)
  }

  function removeFromCart(id: string) {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  const formatPrice = (n: number) => `R$ ${n.toFixed(2).replace('.', ',')}`

  return (
    <div style={{ background: '#050505', minHeight: '100vh', color: '#fff', fontFamily: 'Inter, sans-serif' }}>

      {/* ANNOUNCEMENT BAR */}
      <div style={{ background: '#0d0d0d', borderBottom: '1px solid #1c1c1c', display: 'flex', justifyContent: 'space-around', padding: '8px 16px', fontSize: '10px', fontWeight: 600, letterSpacing: '.06em', color: '#bbb' }}>
        <span>📦 FRETE GRÁTIS ACIMA DE R$199</span>
        <span>💳 ATÉ 6X SEM JUROS</span>
        <span>🔄 TROCA FÁCIL E RÁPIDA</span>
      </div>

      {/* NAV */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: '#050505', borderBottom: '1px solid #1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', height: 58 }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', fontSize: 22 }}>☰</button>
        <Link href="/" style={{ textDecoration: 'none', textAlign: 'center' }}>
          <div style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: 28, letterSpacing: '.15em', color: '#fff', lineHeight: .9 }}>CRIA</div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 7.5, letterSpacing: '.35em', color: '#C9A227', fontWeight: 700, textAlign: 'center' }}>STYLE ✦</div>
        </Link>
        <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', fontSize: 20 }}>🔍</button>
          <button onClick={() => setCartOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', fontSize: 20, position: 'relative' }}>
            🛍️
            {cartCount > 0 && (
              <span style={{ position: 'absolute', top: -6, right: -7, background: '#C9A227', color: '#000', fontSize: 8, fontWeight: 800, borderRadius: '50%', width: 15, height: 15, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: 'relative', background: '#0c0c0c', minHeight: 480, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '28px 22px 32px' }}>
        {banner?.imageUrl && (
          <div style={{ position: 'absolute', right: 0, top: 0, width: '72%', height: '100%', background: `linear-gradient(to right, #050505 0%, transparent 35%), url(${banner.imageUrl}) right top / cover no-repeat` }} />
        )}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} style={{ position: 'relative', zIndex: 2, maxWidth: 240 }}>
          <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '.15em', color: '#C9A227', textTransform: 'uppercase', lineHeight: 1.6, marginBottom: 10 }}>
            {banner?.subtitle || 'NASCIDO NA RUA.\nFEITO PRA SE DESTACAR.'}
          </div>
          <h1 style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: 54, lineHeight: .9, letterSpacing: '.02em', color: '#fff', marginBottom: 14 }}>
            {banner?.title?.split('. ').map((part, i, arr) => (
              <span key={i}>
                {i === arr.length - 1 ? <span style={{ color: '#C9A227' }}>{part}</span> : <>{part}.<br /></>}
              </span>
            )) || <>SUA RUA.<br />SUA HISTÓRIA.<br /><span style={{ color: '#C9A227' }}>SEU ESTILO.</span></>}
          </h1>
          <p style={{ fontSize: 12, color: '#c0c0c0', lineHeight: 1.55, maxWidth: 190, marginBottom: 22 }}>
            {banner?.text || 'Streetwear criado para quem carrega atitude em cada passo.'}
          </p>
          <Link href={banner?.buttonUrl || '/produtos'} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, border: '2px solid #fff', color: '#fff', background: 'transparent', fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', padding: '12px 22px', textDecoration: 'none' }}>
            {banner?.buttonText || 'VER COLEÇÃO'} →
          </Link>
        </motion.div>
      </section>

      {/* CATEGORIAS */}
      <section style={{ padding: '28px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: 20, letterSpacing: '.08em' }}>ESCOLHA SUA VIBE</h2>
          <Link href="/produtos" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '.1em', color: '#C9A227', textTransform: 'uppercase', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5 }}>
            VER TODAS ⊕
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6 }}>
          {(categories.length ? categories : [
            { id: '1', slug: 'bones', name: 'BONÉS', description: 'Estilo, presença e identidade.', icon: '🧢' },
            { id: '2', slug: 'camisetas', name: 'CAMISETAS', description: 'Oversized, estampas exclusivas.', icon: '👕' },
            { id: '3', slug: 'oculos', name: 'ÓCULOS', description: 'O detalhe que muda sua presença.', icon: '🕶️' },
            { id: '4', slug: 'acessorios', name: 'ACESSÓRIOS', description: 'Complete seu visual.', icon: '💎' },
          ]).map(cat => (
            <Link key={cat.id} href={`/produtos?categoria=${cat.slug}`} style={{ background: '#111', border: '1px solid #1e1e1e', padding: '14px 8px 12px', textDecoration: 'none', display: 'block', transition: 'border-color .2s' }}>
              <div style={{ textAlign: 'center', fontSize: 28, marginBottom: 8, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {cat.icon || CATEGORY_ICONS[cat.slug] || '🏷️'}
              </div>
              <div style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: 13, letterSpacing: '.05em', color: '#fff', marginBottom: 3 }}>{cat.name}</div>
              <div style={{ fontSize: 8.5, color: '#777', lineHeight: 1.4 }}>{cat.description}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* LANÇAMENTOS */}
      <section style={{ padding: '0 18px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: 20, letterSpacing: '.08em' }}>LANÇAMENTOS</h2>
          <Link href="/produtos" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: '.1em', color: '#C9A227', textTransform: 'uppercase', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5 }}>
            VER TODOS ⊕
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 155px)', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
          {(products.length ? products : [
            { id: '1', name: 'BONÉ PANDA RED', slug: 'bone-panda-red', price: 129.90, pricePromo: null, images: [] },
            { id: '2', name: 'CAMISETA PANDA OVERSIZED', slug: 'camiseta-panda-oversized', price: 159.90, pricePromo: null, images: [] },
            { id: '3', name: 'ÓCULOS CRIA URBAN BLACK', slug: 'oculos-cria-urban-black', price: 199.90, pricePromo: null, images: [] },
            { id: '4', name: 'CAMISETA MARANATA BROWN', slug: 'camiseta-maranata-brown', price: 149.90, pricePromo: null, images: [] },
          ]).map(product => (
            <motion.div key={product.id} whileHover={{ y: -4 }} style={{ background: '#111', border: '1px solid #1c1c1c', cursor: 'pointer', position: 'relative', flexShrink: 0 }}>
              <Link href={`/produto/${product.slug}`} style={{ textDecoration: 'none' }}>
                <div style={{ height: 150, background: '#1a1a1a', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {product.images[0] ? (
                    <Image src={product.images[0].url} alt={product.name} fill style={{ objectFit: 'cover' }} />
                  ) : (
                    <span style={{ fontSize: 48 }}>
                      {product.name.toLowerCase().includes('boné') ? '🧢' : product.name.toLowerCase().includes('óculos') ? '🕶️' : '👕'}
                    </span>
                  )}
                  <span style={{ position: 'absolute', top: 8, left: 8, background: '#000', border: '1px solid #C9A227', color: '#C9A227', fontSize: 7.5, fontWeight: 700, letterSpacing: '.1em', padding: '2px 7px' }}>NOVO</span>
                </div>
                <div style={{ padding: '10px 10px 32px' }}>
                  <div style={{ fontSize: 10.5, fontWeight: 600, color: '#fff', letterSpacing: '.03em', textTransform: 'uppercase', lineHeight: 1.3, marginBottom: 5 }}>{product.name}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: '#C9A227' }}>{formatPrice(product.pricePromo || product.price)}</div>
                </div>
              </Link>
              <button
                onClick={() => addToCart(product)}
                style={{ position: 'absolute', bottom: 10, right: 10, width: 28, height: 28, background: '#242424', border: '1px solid #333', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 18, lineHeight: 1, fontWeight: 300 }}
              >+</button>
            </motion.div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 5, marginTop: 14 }}>
          {[...Array(7)].map((_, i) => (
            <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: i === 0 ? '#C9A227' : '#2a2a2a' }} />
          ))}
        </div>
      </section>

      {/* MANIFESTO */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 210, background: '#111' }}>
        <div style={{ background: "url('https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80') center/cover no-repeat", filter: 'grayscale(20%)', position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent 50%, #111)' }} />
        </div>
        <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: '.2em', color: '#C9A227', textTransform: 'uppercase', marginBottom: 8 }}>MAIS QUE UMA MARCA.</div>
          <div style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: 30, lineHeight: .9, color: '#fff', marginBottom: 12 }}>
            SER CRIA<br /><em style={{ color: '#C9A227', fontStyle: 'italic' }}>É TER HISTÓRIA.</em>
          </div>
          <p style={{ fontSize: 10.5, color: '#999', lineHeight: 1.65, marginBottom: 14 }}>
            Não importa de onde você veio.<br />
            Importa o que você construiu.<br />
            Cada peça representa coragem, identidade e<br />
            a força de quem transforma a própria realidade.
          </p>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.1em', color: '#ccc', textTransform: 'uppercase' }}>
            CRIA STYLE — <Link href="/sobre" style={{ color: '#C9A227' }}>VISTA SUA ESSÊNCIA.</Link>
          </div>
        </div>
      </div>

      {/* PERKS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}>
        {[
          { icon: '📦', label: 'ENVIO PARA\nTODO BRASIL' },
          { icon: '🔒', label: 'COMPRA 100%\nSEGURA' },
          { icon: '💳', label: 'ATÉ 6X\nSEM JUROS' },
          { icon: '🎁', label: 'EMBALAGEM\nEXCLUSIVA' },
        ].map((p, i) => (
          <div key={i} style={{ padding: '18px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, textAlign: 'center', borderRight: i < 3 ? '1px solid #1a1a1a' : 'none' }}>
            <span style={{ fontSize: 22 }}>{p.icon}</span>
            <span style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: '.06em', color: '#fff', textTransform: 'uppercase', lineHeight: 1.4, whiteSpace: 'pre-line' }}>{p.label}</span>
          </div>
        ))}
      </div>

      {/* SOCIAL PROOF */}
      <section style={{ padding: '24px 18px' }}>
        <div style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: 18, letterSpacing: '.06em', marginBottom: 16 }}>QUEM USA, RECOMENDA.</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, alignItems: 'start' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 4 }}>
            {['🧑‍🦱', '👩‍🦱', '🧑‍🦲', '👩'].map((e, i) => (
              <div key={i} style={{ aspectRatio: '1', background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>{e}</div>
            ))}
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: '#C9A227', fontSize: 15, letterSpacing: 2, marginBottom: 8 }}>★★★★★</div>
            <p style={{ fontSize: 11, fontStyle: 'italic', color: '#ccc', lineHeight: 1.5, marginBottom: 10 }}>"Não é só uma roupa,<br />é uma identidade."</p>
            <div style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: 32, color: '#C9A227', lineHeight: 1 }}>+5.000</div>
            <div style={{ fontSize: 8, color: '#777', letterSpacing: '.1em', textTransform: 'uppercase' }}>CLIENTES CRIA STYLE</div>
          </div>
        </div>
      </section>

      {/* CTA BAR */}
      <div style={{ background: '#111', padding: '28px 22px', textAlign: 'center', borderTop: '1px solid #1a1a1a' }}>
        <div style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: 26, letterSpacing: '.04em', lineHeight: 1, marginBottom: 4 }}>
          VOCÊ NÃO SEGUE TENDÊNCIA.<br /><em style={{ color: '#C9A227', fontStyle: 'italic' }}>VOCÊ CRIA A SUA.</em>
        </div>
        <Link href="/produtos" style={{ marginTop: 16, background: '#C9A227', color: '#fff', border: 'none', fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', padding: '16px 28px', display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', maxWidth: 320, justifyContent: 'center', width: '100%' }}>
          COMPRAR AGORA →
        </Link>
      </div>

      {/* CART DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.75)', zIndex: 200 }} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: .35 }}
              style={{ position: 'fixed', right: 0, top: 0, bottom: 0, width: 'min(340px, 100vw)', background: '#111', zIndex: 201, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 20px', borderBottom: '1px solid #222' }}>
                <div style={{ fontFamily: '"Bebas Neue", sans-serif', fontSize: 18, letterSpacing: '.1em' }}>SEU CARRINHO</div>
                <button onClick={() => setCartOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', fontSize: 22 }}>✕</button>
              </div>
              <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
                {cart.length === 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#555', gap: 10, fontSize: 13 }}>
                    <span style={{ fontSize: 40 }}>🛍️</span>
                    <span>Seu carrinho está vazio</span>
                  </div>
                ) : cart.map(item => (
                  <div key={item.id} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: '1px solid #1e1e1e' }}>
                    <div style={{ width: 56, height: 56, background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{item.emoji}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.04em', textTransform: 'uppercase', marginBottom: 4 }}>{item.name} {item.qty > 1 ? `×${item.qty}` : ''}</div>
                      <div style={{ fontSize: 12, color: '#C9A227', fontWeight: 700 }}>{formatPrice(item.price * item.qty)}</div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#555', fontSize: 16 }}>✕</button>
                  </div>
                ))}
              </div>
              <div style={{ padding: '16px 20px', borderTop: '1px solid #222' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, marginBottom: 14 }}>
                  <span>TOTAL</span>
                  <span style={{ color: '#C9A227', fontSize: 16 }}>{formatPrice(cartTotal)}</span>
                </div>
                <button style={{ width: '100%', background: '#C9A227', color: '#fff', border: 'none', fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', padding: '16px 28px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  FINALIZAR COMPRA →
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', background: '#C9A227', color: '#000', fontSize: 10.5, fontWeight: 800, letterSpacing: '.1em', padding: '11px 24px', zIndex: 999, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            ADICIONADO AO CARRINHO ✓
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
