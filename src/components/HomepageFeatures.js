import React from 'react';
import clsx from 'clsx';
import styles from '../pages/index.module.css'; // Re-use homepage styles or create specific ones if needed

const FeatureList = [
  {
    title: 'Embodied Intelligence',
    // ImgSrc can be relative to static folder or a URL
    ImgSrc: require('@site/static/img/physical_ai_icon.svg').default,
    description: (
      <>
        Explore the fundamental concept of Physical AI, where intelligence is inextricably linked to a physical body, enabling robots to learn and interact with the real world.
      </>
    ),
  },
  {
    title: 'Advanced Control & Learning',
    ImgSrc: require('@site/static/img/robot_control_icon.svg').default,
    description: (
      <>
        Dive into modern control strategies, from Reinforcement Learning to the cutting-edge integration of Large Language Models for autonomous robot behavior.
      </>
    ),
  },
  {
    title: 'Ethical & Societal Impact',
    ImgSrc: require('@site/static/img/ethics_icon.svg').default,
    description: (
      <>
        Understand the profound ethical, economic, and social implications of advanced Physical AI and humanoid robotics, shaping a responsible future.
      </>
    ),
  },
];

function Feature({ImgSrc, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        {/* Placeholder for SVG icons, we will create these dummy SVGs */}
        <ImgSrc className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}