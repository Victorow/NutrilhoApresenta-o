import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Button from './Button'
import './PageHeader.css'

interface PageHeaderProps {
  title: string
  subtitle?: string
  actions?: React.ReactNode
  showBackButton?: boolean
}

export default function PageHeader({ 
  title, 
  subtitle, 
  actions,
  showBackButton = true 
}: PageHeaderProps) {
  const navigate = useNavigate()

  return (
    <div className="page-header-component">
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      <div className="page-header-actions">
        {showBackButton && (
          <Button variant="outline" onClick={() => navigate(-1)} icon={<ArrowLeft size={18} />}>
            Voltar
          </Button>
        )}
        {actions}
      </div>
    </div>
  )
}
