import { APP_NAME, APP_YEAR } from '@/store/ultimoConst';
import { getTranslation } from '@/i18n';

const Footer = () => {
  const { t } = getTranslation();

  return (
    <div className="mt-auto p-6 pt-0 text-center dark:text-white-dark ltr:sm:text-left rtl:sm:text-right">
      &copy; {APP_YEAR}-{new Date().getFullYear()} {APP_NAME}. {t('all_rights_reserved')}
    </div>
  );
};

export default Footer;
