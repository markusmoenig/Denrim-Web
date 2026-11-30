import React, { useRef, useState } from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import { translate } from '@docusaurus/Translate';
import styles from './index.module.css';
import {platformVersions} from '../data/platformVersions';
import {videoTutorials} from '../data/videoTutorials';
const store = 'https://apps.apple.com/app/denrim-forge/id6767993560';
const forum = 'https://community.denrim.com';
const media = '/img/screenshots/forge/';
export default function Home() {
  const brokenLinks = useBrokenLinks();
  ['get-forge', 'gallery', 'videos', 'features'].forEach(id => brokenLinks.collectAnchor(id));
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const gallery = [
    {file: 'v1.6/dragon-painting.webp', name: translate({id: 'forge.gallery.dragon', message: 'Dragon painting'}), category: 'models'},
    {file: 'v1.6/robocat-grab-brush.webp', name: translate({id: 'forge.gallery.grab', message: 'Grab Brush'}), category: 'workflow'},
    {file: 'v1.6/robocat-modeling.webp', name: 'RoboCat', category: 'models'},
    {file: 'v1.6/ogre-painting.webp', name: translate({id: 'forge.gallery.ogre', message: 'Ogre painting'}), category: 'models'},
    {file: 'v1.6/treasure-chest.webp', name: translate({id: 'forge.gallery.chest', message: 'Treasure chest'}), category: 'models'},
    {file: 'v1.6/car-uv.webp', name: translate({id: 'forge.gallery.uv', message: 'Car UV editing'}), category: 'workflow'},
    {file: 'forge_castle_printed.jpg', name: translate({id: 'forge.gallery.castle', message: 'Printed castle'}), category: 'prints'},
  ];
  const filters = [['all', translate({
    id: 'forge.home.all',
    message: 'All work'
  })], ['models', translate({
    id: 'forge.home.models',
    message: 'Models'
  })], ['workflow', translate({
    id: 'forge.home.workflow',
    message: 'In the editor'
  })], ['prints', translate({
    id: 'forge.home.prints',
    message: '3D prints'
  })]];
  const features = [['01', translate({
    id: 'forge.home.model',
    message: 'Shape your idea'
  }), translate({
    id: 'forge.home.modelBody',
    message: 'Build live Union, Subtract, and Intersect stacks while keeping source objects editable. Refine with Extrude, Bevel, and Grab Brush, then place details with vertex and edge-midpoint snapping.'
  })], ['02', translate({
    id: 'forge.home.paint',
    message: 'Make it your own'
  }), translate({
    id: 'forge.home.paintBody',
    message: 'Paint in layers, protect details with pixel masks, and blend PBR materials. Add procedural brushes, bake ambient occlusion, and work directly on the model or its UV atlas.'
  })], ['03', translate({
    id: 'forge.home.animate',
    message: 'Set it in motion'
  }), translate({
    id: 'forge.home.animateBody',
    message: 'Build object hierarchies and animate position, rotation, and scale. Create clips, edit keyframes, and give your creations a life of their own.'
  })], ['04', translate({
    id: 'forge.home.export',
    message: 'Take it further'
  }), translate({
    id: 'forge.home.exportBody',
    message: 'Export to game engines, renderers, or your 3D-printing workflow. Work with GLB, OBJ, USDZ, STL, and PNG, including animated GLB exports.'
  })]];
  const faq = [[translate({
    id: 'forge.home.platformQ',
    message: 'Where can I get Forge?'
  }), translate({
    id: 'forge.home.platformA',
    message: 'Forge is available for Windows and Linux, and on the App Store for macOS and iPadOS. Android is coming soon.'
  })], [translate({
    id: 'forge.home.demoQ',
    message: 'Is there a desktop demo?'
  }), translate({
    id: 'forge.home.demoA',
    message: 'Yes. Download the Windows or Linux demo from the Desktop page. Saving, exporting, and public uploads are disabled in the demo. A one-time $14.99 purchase unlocks both platforms, with unlimited installs.'
  })], [translate({
    id: 'forge.home.beginnerQ',
    message: 'Is Forge a good place to start with 3D?'
  }), translate({
    id: 'forge.home.beginnerA',
    message: 'Forge brings the essential modeling steps into a focused workspace. Start with simple shapes and use the contextual help built into the tools, alongside the manual and community tutorials.'
  })], [translate({
    id: 'forge.home.shareQ',
    message: 'Where can I share what I make?'
  }), translate({
    id: 'forge.home.shareA',
    message: 'Visit the Forum to post your models in Showcase, ask questions, share tutorials, and discuss ideas with other Forge artists.'
  })]];
  function openImage(item) {
    setSelected(item);
    dialog.current.showModal();
  }
  return <Layout title={translate({
    id: 'forge.home.title',
    message: '3D Modeling for Windows, Linux, Mac & iPad'
  })} description={translate({
    id: 'forge.home.description',
    message: 'Denrim: Forge is a cross-platform 3D editor for low-poly modeling, UV editing, painting, and animation on Windows, Linux, Mac, and iPad. Try the desktop demo.'
  })} noFooter>
    <Head>
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        '@id': 'https://denrim.com/#forge',
        name: 'Denrim: Forge',
        url: 'https://denrim.com/',
        description: translate({id: 'forge.home.description', message: 'Denrim: Forge is a cross-platform 3D editor for low-poly modeling, UV editing, painting, and animation on Windows, Linux, Mac, and iPad. Try the desktop demo.'}),
        applicationCategory: 'DesignApplication',
        operatingSystem: ['Windows', 'Linux', 'macOS', 'iPadOS'],
        image: 'https://denrim.com/img/screenshots/forge/v1.6/dragon-painting.webp',
        featureList: ['Non-destructive Boolean modeling', 'Low-poly 3D modeling', 'UV editing', 'Texture painting', 'Object animation', '3D printing exports'],
        author: {'@type': 'Person', name: 'Markus Moenig'}
      })}</script>
    </Head>
    <main className={styles.home}>
      <section className={styles.hero} aria-labelledby="forge-title">
        <img className={styles.banner} src="/img/forge-banner.png" width="2172" height="724" alt={translate({
          id: 'forge.home.bannerAlt',
          message: 'Denrim: Forge — Low Poly Modeling Tool'
        })} fetchPriority="high" />
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{translate({
              id: 'forge.home.eyebrow',
              message: 'Cross-platform 3D modeling & editing'
            })}</p>
          <h1 id="forge-title">{translate({
              id: 'forge.home.headline',
              message: 'Make something'
            })}{' '}<em>{translate({
                id: 'forge.home.headlineAccent',
                message: 'uniquely yours.'
              })}</em></h1>
          <p className={styles.lead}>{translate({
              id: 'forge.home.lead',
              message: 'Denrim: Forge brings low-poly 3D modeling, UV editing, painting, and animation to Windows, Linux, Mac, and iPad. Create game props, playful characters, and models for 3D printing.'
            })}</p>
          <Link className={styles.releaseLink} to="/blog/denrim-forge-v1-6">
            <span className={styles.releaseBadge}>{translate({
              id: 'forge.home.release16.badge', message: 'Forge 1.6'
            })}</span>
            <span className={styles.releaseCopy}>
              <strong>{translate({
                id: 'forge.home.release16.title', message: 'See what’s new in Forge 1.6'
              })}</strong>
              <span>{translate({
                id: 'forge.home.release16.summary',
                message: 'Non-destructive Booleans, Grab Brush, layered painting, scenes, and much more.'
              })}</span>
            </span>
            <span className={styles.releaseArrow} aria-hidden="true">→</span>
          </Link>
          <div className={styles.releaseLink}>
            <span className={styles.releaseBadge}>v1.6.66</span>
            <div className={styles.releaseCopy}>
              <strong>{translate({
                id: 'forge.home.release1666.title', message: 'What’s new'
              })}</strong>
              <ul className={styles.releasePoints}>
                <li>{translate({
                  id: 'forge.home.release1666.selectPath',
                  message: 'Use Select Path to select a route between two vertices, edges, or faces on the same mesh.'
                })}</li>
                <li>{translate({
                  id: 'forge.home.release1666.mergeAndBevel',
                  message: 'Merge vertices at the first selection, the center, or the last selection. Edge Bevel now rounds the corners of open rims while keeping the opening intact.'
                })}</li>
                <li>{translate({
                  id: 'forge.home.release1666.interface',
                  message: 'Adjust Interface Scale from 70% to 100%. Customized toolbars fit more controls on narrow screens and put extra tools in the overflow menu.'
                })}</li>
                <li>{translate({
                  id: 'forge.home.release1666.trackpad',
                  message: 'Pinch to zoom more smoothly with a hardware trackpad on iPad.'
                })}</li>
                <li>{translate({
                  id: 'forge.home.release1666.bugFixes',
                  message: 'General bug fixes.'
                })}</li>
              </ul>
            </div>
          </div>
          <div className={styles.actions}><a className={styles.primary} href="#get-forge">{translate({
                id: 'forge.home.get',
                message: 'Get Forge'
              })} <span aria-hidden="true">↗</span></a><a className={styles.secondary} href="#gallery">{translate({
                id: 'forge.home.explore',
                message: 'Explore the gallery'
              })} <span aria-hidden="true">↓</span></a></div>
          <p className={styles.availability}><span aria-hidden="true" />{translate({
              id: 'forge.home.available',
              message: 'Available now for Windows, Linux, Mac, and iPad'
            })}</p>
        </div>
      </section>

      <figure className={styles.heroShowcase}>
        <a href={`${media}v1.6/dragon-painting.webp`} aria-label={translate({
          id: 'forge.home.dragonFullSize', message: 'View the dragon painting screenshot at full size'
        })}>
          <img src={`${media}v1.6/dragon-painting.webp`} width="2880" height="1800" alt={translate({
            id: 'forge.home.dragonAlt', message: 'A green dragon painted in Forge 1.6, with editable paint layers, glowing eyes, and PBR material controls'
          })} fetchPriority="high" />
        </a>
      </figure>

      <section className={`${styles.section} ${styles.downloadSection}`} id="get-forge" aria-labelledby="download-title">
        <div className={styles.motion}>
          <div className={styles.sectionLabel}><span className={styles.eyebrow}>{translate({
                id: 'forge.home.motionLabel',
                message: 'Made in Forge'
              })}</span><span>{translate({
                id: 'forge.home.motionTag',
                message: 'Model → paint → animate'
              })}</span></div>
          <video controls playsInline preload="none" poster={`${media}forge_mac_robocat.png`} aria-label={translate({
            id: 'forge.home.videoLabel',
            message: 'Watch RoboCat walking, animated in Denrim: Forge'
          })}><source src={`${media}forge_cat_walk_h264_v2.mp4`} type="video/mp4" /></video>
          <div className={styles.caption}><strong>{translate({
                id: 'forge.home.motionTitle',
                message: 'Big ideas start with simple shapes.'
              })}</strong><a href="https://www.youtube.com/@DenrimApps">{translate({
                id: 'forge.home.watch',
                message: 'More videos'
              })} ↗</a></div>
        </div>
        <div className={styles.downloads}>
          <p className={styles.eyebrow}>{translate({
              id: 'forge.home.downloadLabel',
              message: 'Your next creation starts here'
            })}</p>
          <h2 id="download-title">{translate({
              id: 'forge.home.downloadTitle',
              message: 'Get Denrim: Forge'
            })}</h2>
          <div className={styles.apple}><div><h3>{translate({
                  id: 'forge.home.apple',
                  message: 'Mac & iPad'
                })} <small className={styles.platformVersion}>v{platformVersions.apple}</small></h3><p>{translate({
                  id: 'forge.home.appleBody',
                  message: 'Native apps. Your projects, connected with iCloud.'
                })}</p></div><a href={store}><img src="/img/appstore-white.svg" width="150" height="50" alt={translate({
                id: 'forge.home.appstore',
                message: 'Download Denrim: Forge on the App Store'
              })} /></a></div>
          <div className={styles.future}><div><h3>{translate({
                  id: 'forge.home.desktop',
                  message: 'Windows & Linux'
                })} <small className={styles.platformVersion}>v{platformVersions.desktop}</small></h3><p>{translate({
                  id: 'forge.home.desktopBody',
                  message: 'Free demo · Unlock both for $14.99'
                })}</p></div><Link className={styles.desktopLink} to="/desktop">{translate({id: 'forge.home.desktopDownload', message: 'Download & unlock'})} ↗</Link></div>
          <div className={styles.future}><div><h3>{translate({
                  id: 'forge.home.android',
                  message: 'Android'
                })}</h3><p>{translate({
                  id: 'forge.home.androidBody',
                  message: 'Coming to Google Play'
                })}</p></div><span>{translate({
                id: 'forge.home.soon',
                message: 'Coming soon'
              })}</span></div>
          <Link className={styles.newsLink} to="/blog">{translate({
              id: 'forge.home.releaseNews',
              message: 'Follow development & release news'
            })} ↗</Link>
        </div>
      </section>

      <section className={styles.section} id="gallery" aria-labelledby="gallery-title">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>{translate({
                id: 'forge.home.galleryEyebrow',
                message: 'Made with Denrim: Forge'
              })}</p><h2 id="gallery-title">{translate({
                id: 'forge.home.galleryTitle',
                message: 'Small polygons. Big possibilities.'
              })}</h2></div><a href={`${forum}/c/showcase/5`}>{translate({
              id: 'forge.home.showcase',
              message: 'Visit the Showcase'
            })} ↗</a></div>
        <div className={styles.filters} role="group" aria-label={translate({
          id: 'forge.home.filterLabel',
          message: 'Filter gallery'
        })}>{filters.map(([id, label]) => <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}</div>
        <div className={styles.gallery}>{gallery.filter(item => filter === 'all' || item.category === filter).map(item => <button className={styles.galleryItem} key={item.file} onClick={() => openImage(item)} aria-label={translate({id: 'forge.home.viewImage', message: 'View {image}'}, {image: item.name})}><div className={styles.imageWrap}><img src={`${media}${item.file}`} alt={item.name} loading="lazy" width="960" height="600" /><span aria-hidden="true">↗</span></div></button>)}</div>
        <p className={styles.galleryNote}>{translate({
            id: 'forge.home.galleryNote',
            message: 'Your next project belongs here. Share what you make on the Forum.'
          })} <a href={forum}>{translate({
              id: 'forge.home.join',
              message: 'Join the community'
            })} ↗</a></p>
      </section>

      <section className={`${styles.section} ${styles.videosSection}`} id="videos" aria-labelledby="videos-title">
        <div className={styles.sectionHeading}><div>
          <p className={styles.eyebrow}>{translate({id: 'forge.home.videosEyebrow', message: 'Watch. Learn. Create.'})}</p>
          <h2 id="videos-title">{translate({id: 'forge.home.videosTitle', message: 'Videos / Tutorials'})}</h2>
        </div></div>
        <p className={styles.videosIntro}>{translate({id: 'forge.home.videosIntro', message: 'See Forge in action, learn a technique, and follow along with creators from the community.'})}</p>
        <div className={styles.videoGrid}>
          {videoTutorials.map(video => <a className={styles.videoCard} key={video.id} href={video.url}>
            <div className={styles.videoThumbnail}>
              <img src={video.thumbnail} alt="" loading="lazy" width="480" height="360" />
              <span className={styles.videoPlay} aria-hidden="true">▶</span>
            </div>
            <div className={styles.videoDetails}>
              <p>{video.creator}</p>
              <h3>{video.title}</h3>
              <span className={styles.videoCta}>{translate({id: 'forge.home.watchOnYoutube', message: 'Watch on YouTube'})} <span aria-hidden="true">↗</span></span>
            </div>
          </a>)}
        </div>
      </section>

      <section className={`${styles.section} ${styles.features}`} id="features" aria-labelledby="features-title"><div className={styles.sectionHeading}><div><p className={styles.eyebrow}>{translate({
                id: 'forge.home.featureEyebrow',
                message: 'One app. From first shape to final asset.'
              })}</p><h2 id="features-title">{translate({
                id: 'forge.home.featureTitle',
                message: 'Stay in the creative flow.'
              })}</h2></div><Link to="/docs/denrim_forge/getting-started">{translate({
              id: 'forge.home.manual',
              message: 'Explore the manual'
            })} ↗</Link></div><div className={styles.featureGrid}>{features.map(([number, title, body]) => <article key={number}><span className={styles.number}>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>

      <section className={`${styles.section} ${styles.community}`} aria-labelledby="community-title"><img src="/img/forge-icon.png" width="100" height="100" alt="" loading="lazy" /><div><p className={styles.eyebrow}>{translate({
              id: 'forge.home.communityEyebrow',
              message: 'Better when we create together'
            })}</p><h2 id="community-title">{translate({
              id: 'forge.home.communityTitle',
              message: 'Meet your fellow makers.'
            })}</h2><p>{translate({
              id: 'forge.home.communityBody',
              message: 'Show your work. Ask a question. Share a technique. The Forge Forum is a home for your creations and conversations worth coming back to.'
            })}</p></div><a className={styles.primary} href={forum}>{translate({
            id: 'forge.home.forum',
            message: 'Visit the Forum'
          })} ↗</a></section>

      <section className={`${styles.section} ${styles.faq}`} aria-labelledby="faq-title"><div><p className={styles.eyebrow}>{translate({
              id: 'forge.home.faqEyebrow',
              message: 'A few things to know'
            })}</p><h2 id="faq-title">{translate({
              id: 'forge.home.faq',
              message: 'Questions?'
            })}</h2><Link to="/support">{translate({
              id: 'forge.home.support',
              message: 'Get in touch'
            })} ↗</Link></div><div>{faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      <footer className={styles.footer}><a className={styles.footerBrand} href="#"><img src="/img/forge-icon.png" alt="" width="32" height="32" />Denrim: Forge</a><nav aria-label={translate({
          id: 'forge.home.footerNav',
          message: 'Footer'
        })}><Link to="/docs/denrim_forge/getting-started">{translate({
              id: 'forge.home.manualShort',
              message: 'Manual'
            })}</Link><a href={forum}>{translate({
              id: 'forge.home.forumShort',
              message: 'Forum'
            })}</a><a href="https://discord.gg/PYknqQ2RBD">Discord</a><a href="https://www.youtube.com/@DenrimApps">YouTube</a><Link to="/noise">Denrim: Noise</Link><Link to="/privacy">{translate({
              id: 'forge.home.privacy',
              message: 'Privacy'
            })}</Link><Link to="/support">{translate({
              id: 'forge.home.supportShort',
              message: 'Support'
            })}</Link></nav><small>© {new Date().getFullYear()} Markus Moenig</small></footer>
      <dialog className={styles.lightbox} ref={dialog} aria-label={selected ? selected.name : translate({id: 'forge.home.imagePreview', message: 'Image preview'})} onClick={event => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}><button autoFocus className={styles.close} onClick={() => dialog.current.close()} aria-label={translate({
          id: 'forge.home.close',
          message: 'Close image'
        })}>×</button>{selected && <figure><img src={`${media}${selected.file}`} alt={selected.name} /></figure>}</dialog>
    </main>
  </Layout>;
}
