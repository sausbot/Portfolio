import type { Company } from '../../types';
import DraggableIcon from '../DraggableIcon/DraggableIcon';
import styles from './IndustryView.module.css';

interface Props {
  companies: Company[];
  onCompanyClick: (company: Company) => void;
}

export default function IndustryView({ companies, onCompanyClick }: Props) {
  return (
    <div className={styles.canvas}>
      {companies.map((company) => (
        <DraggableIcon
          key={company.id}
          iconSrc={company.iconSrc}
          label={company.name}
          defaultPosition={company.defaultPosition}
          onActivate={() => onCompanyClick(company)}
        />
      ))}
    </div>
  );
}
