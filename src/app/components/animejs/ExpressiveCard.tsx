import React from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { SplitTitle, plainTitle } from '../catalogue';

export interface ExpressiveCardProps {
  id?: string;
  title: string;
  subtitle?: string;
  image: string;
  inquireHref?: string;
  className?: string;
}

/** Catalogue product card: arch image, two-weight title, description, rule, "Inquire →". */
export const ExpressiveCard: React.FC<ExpressiveCardProps> = ({
  title,
  subtitle,
  image,
  inquireHref = '/contact',
  className = '',
}) => {
  const { t } = useTranslation();
  const cardSubtitle = subtitle || t('products.card.origin', 'Kayu Jati Asli Kudus');

  return (
    <article className={`group flex flex-col h-full ${className}`}>
      <div className="arch aspect-[3/4] w-full bg-beige">
        <img
          src={image}
          alt={plainTitle(title)}
          loading="lazy"
          className="block w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-col flex-grow pt-7 text-center">
        <h3 className="text-[24px] leading-tight text-espresso mb-3">
          <SplitTitle text={title} />
        </h3>
        <p className="text-muted text-[15px] flex-grow max-w-xs mx-auto">{cardSubtitle}</p>

        <div className="mt-6 pt-5 border-t border-espresso/15 flex justify-end">
          <Link to={inquireHref} className="text-link">
            <span>{t('products.card.inquire')}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
};
