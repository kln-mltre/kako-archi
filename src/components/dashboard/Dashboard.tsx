import React from 'react';
import { Card } from '@/components/ui/Card';
import { Typography } from '@/components/ui/Typography';
import { Button } from '@/components/ui/Button';
import { BookOpen, Trophy, Clock } from 'lucide-react';
import styles from './Dashboard.module.css';

export const Dashboard = () => {
  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <Typography variant="h1">Bonjour,</Typography>
        <Typography variant="body" color="secondary">
          Voici votre progression dans la formation Kako Archi.
        </Typography>
      </header>

      <div className={styles.statsGrid}>
        <Card className={styles.statCard}>
          <div className={styles.statIconWrapper}>
            <BookOpen className={styles.statIcon} size={24} />
          </div>
          <div>
            <Typography variant="h4">0/3</Typography>
            <Typography variant="small" color="secondary">Modules complétés</Typography>
          </div>
        </Card>
        
        <Card className={styles.statCard}>
          <div className={styles.statIconWrapper}>
            <Trophy className={styles.statIcon} size={24} />
          </div>
          <div>
            <Typography variant="h4">0%</Typography>
            <Typography variant="small" color="secondary">Progression globale</Typography>
          </div>
        </Card>

        <Card className={styles.statCard}>
          <div className={styles.statIconWrapper}>
            <Clock className={styles.statIcon} size={24} />
          </div>
          <div>
            <Typography variant="h4">0h</Typography>
            <Typography variant="small" color="secondary">Temps d'étude</Typography>
          </div>
        </Card>
      </div>

      <section className={styles.modulesSection}>
        <Typography variant="h3" className={styles.sectionTitle}>Continuer la formation</Typography>
        <Card className={styles.moduleCard}>
          <div className={styles.moduleInfo}>
            <Typography variant="h4">Module 1 : Fondements Théoriques</Typography>
            <Typography variant="body" color="secondary" className={styles.moduleDesc}>
              Histoire de l'art, architecture vernaculaire, et éco-conception.
            </Typography>
          </div>
          <Button variant="primary">
            Commencer
          </Button>
        </Card>
      </section>
    </div>
  );
};
