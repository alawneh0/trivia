import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher';

const Landing = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <>
            <LanguageSwitcher />
            <div className="card animate-fade-in">
                <h1>{t('app.title')}</h1>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                    {t('app.subtitle')}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <button className="btn-primary" onClick={() => navigate('/host')}>
                        {t('landing.hostButton')}
                    </button>
                    <button className="btn-secondary" onClick={() => navigate('/play')}>
                        {t('landing.joinButton')}
                    </button>
                </div>
            </div>
        </>
    );
};

export default Landing;

