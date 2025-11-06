import Link from 'next/link';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div style={{
        textAlign: 'center',
        maxWidth: '600px',
        background: 'white',
        padding: '3rem',
        borderRadius: '16px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
      }}>
        <div style={{
          fontSize: '6rem',
          fontWeight: '900',
          background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '1rem'
        }}>
          404
        </div>
        
        <h1 style={{
          fontSize: '2rem',
          fontWeight: '700',
          color: '#1A202C',
          marginBottom: '1rem'
        }}>
          Page Not Found
        </h1>
        
        <p style={{
          fontSize: '1.1rem',
          color: '#4A5568',
          marginBottom: '2rem'
        }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <Link
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '12px 24px',
              background: 'linear-gradient(135deg, #3B82F6, #2563EB)',
              color: 'white',
              borderRadius: '10px',
              fontWeight: '600',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)'
            }}
          >
            <Home size={20} />
            Go Home
          </Link>
          
          <Link
            href="/advanced-search"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '12px 24px',
              background: 'white',
              color: '#3B82F6',
              border: '1px solid #3B82F6',
              borderRadius: '10px',
              fontWeight: '600',
              textDecoration: 'none',
              transition: 'all 0.3s ease'
            }}
          >
            <Search size={20} />
            Search Jobs
          </Link>
        </div>
      </div>
    </div>
  );
}