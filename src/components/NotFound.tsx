import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import './NotFound.css'

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <div className="not-found">
      <div className="not-found-content">
        <div className="error-code">404</div>
        <h1 className="title">{t('errors.notFound')}</h1>
        <p className="description">{t('errors.notFoundDesc')}</p>
        <Link to="/" className="home-link">
          {t('errors.goHome')}
        </Link>
      </div>
      <div className="gradient-orb orb-1"></div>
      <div className="gradient-orb orb-2"></div>
    </div>
  )
}
