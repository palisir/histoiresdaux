import Image from "next/image";
import auteure from "./images/christine-daux.jpg";
import Link from "next/link";

const AuthorWidget = () => {
  return (
    <section
      id="custom_post_widget-4"
      className="widget widget_custom_post_widget"
    >
      <h2 className="widget-title">L&rsquo;auteure :</h2>
      <div className="encart-auteure">
        <Image
          src={auteure}
          alt="auteure"
          width={240}
          height={250}
          className="img-auteure alignnone size-full wp-image-104"
        />
        <div className="auteure-resume">
          <div className="auteure-resume-content">
            J&rsquo;ai une vie que l&rsquo;on pourrait dire de tabouret !
            J&rsquo;ai un pied &agrave; Strasbourg o&ugrave; j&rsquo;ai
            &eacute;tudi&eacute;, travaill&eacute;, comme psychologue, me suis
            mari&eacute;e et y ai eu mes enfants. J&rsquo;ai un deuxi&egrave;me
            pied dans les Vosges o&ugrave; j&rsquo;ai v&eacute;cu et o&ugrave; je
            retourne souvent car c&rsquo;est l&agrave; que sont plant&eacute;es
            mes racines maternelles et un troisi&egrave;me dans la vall&eacute;e
            de la Bruche o&ugrave; j&rsquo;ai mon nid de verdure. Aujourd&rsquo;hui
            retrait&eacute;e de mes fonctions de psychologue, je reste active
            dans le domaine de la formation et de l&rsquo;&eacute;criture. Quand
            je n&rsquo;&eacute;cris pas moi-m&ecirc;me, j&rsquo;aime embarquer des
            publics de toutes origines dans les joies de l&rsquo;&eacute;criture
            partag&eacute;e.
          </div>
          <p>
            <Link className="auteure-readmore" href="/a-propos/">
              En savoir plus →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default AuthorWidget;
