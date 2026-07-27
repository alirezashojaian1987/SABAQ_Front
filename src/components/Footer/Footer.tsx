import styles from "./Footer.module.scss";

type FooterLink={
    label:string;
    href:string;
};

type FooterSection={
    title:string;
    links:FooterLink[];
};

type FooterSocialLink=FooterLink & {
    icon?:React.ReactNode;
    ariaLabel?:string;
};

type FooterProps={
    brandName?:string;
    brandDescription?:string;
    sections?:FooterSection[];
    socialLinks?:FooterSocialLink[];
    legalLinks?:FooterLink[];
    copyright?:string;
    className?:string;
    children?:React.ReactNode;
};

export default function Footer({
    brandName="نردبان",
    brandDescription ="پلتفرم آموزشی آنلاین برای رشد مهارت‌های کودکان با همراهی والدین.",
    sections=[],
    socialLinks=[],
    legalLinks=[],
    copyright,
    className,
    children,
}: FooterProps){
    const currentYear=new Date().getFullYear();

    return(
        <footer className={`${styles.footer} ${className ?? ""}`.trim()}>
            <div className={styles.content}>
                <div className={styles.brandColumn}>
                    <h2>{brandName}</h2>
                    <p>{brandDescription}</p>

                    {socialLinks.length > 0 && (
                        <div className={styles.socialLinks}>
                            {socialLinks.map((social)=>(
                                <a
                                    key={`${social.label}-${social.href}`}
                                    href={social.href}
                                    aria-label={social.ariaLabel ?? social.label}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {social.icon ?? social.label}
                                </a>
                            ))}
                        </div>
                    )}
                </div>

                {sections.length > 0 && (
                    <nav className={styles.sections} aria-label="پیوندهای فوتر">
                        {sections.map((section)=>(
                            <div className={styles.section} key={section.title}>
                                <h3>{section.title}</h3>
                                <ul>
                                    {section.links.map((link) => (
                                        <li key={`${section.title}-${link.href}`}>
                                            <a href={link.href}>{link.label}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                )}

                {children && <div className={styles.extraContent}>{children}</div>}
            </div>

            <div className={styles.bottomBar}>
                <p>{copyright ?? `© ${currentYear} ${brandName}. تمامی حقوق محفوظ است.`}</p>

                {legalLinks.length > 0 && (
                    <div className={styles.legalLinks}>
                        {legalLinks.map((link) => (
                            <a key={`${link.label}-${link.href}`} href={link.href}>
                                {link.label}
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </footer>
    );
}
