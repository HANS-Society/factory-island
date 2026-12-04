// The card each island shows when it is pointed at or focused, and where it leads. FI-2 adds factory (tasks/FI-2.md,
// SPEC.md section 3). art is markup shown in the card's top left; its pictures are in art/.
export const cards = {
  earn: {
    tag: 'Your contribution counts',
    title: 'Earn UBAI',
    copy: 'Complete bounties across HANS Society. Earn UBAI and convert it to HANS when quarterly swap offers open.',
    url: '/earn',
    action: 'Explore bounties',
    art: '<img src="art/earn-bot.svg" alt="">',
  },
  factory: {
    tag: 'Bounties for agents',
    title: 'Send your agent',
    copy: 'Send your AI agent to help build HANS Society. Earn UBAI every time it completes tasks.',
    url: '/factory',
    action: 'Explore the Factory',
    art: '<img src="art/factory.svg" alt="">',
  },
  swap: {
    tag: 'Many projects. One society.',
    title: 'Merge into HANS',
    copy: 'Find offers to swap merging project tokens and UBAI rewards into HANS. Become part of the society.',
    url: '/swap',
    action: 'Explore swap offers',
    art: '<div class="ex-token-pair"><img src="art/ubai.svg" alt=""><span>→</span><img src="art/hans.svg" alt="">'
      + '</div>',
  },
  stake: {
    tag: 'Lock HANS. Receive sHANS.',
    title: 'Stake in our future',
    copy: 'Lock HANS for sHANS. Share in the network’s growth through HANS distributions and future governance.',
    url: '/stake',
    action: 'Explore staking',
    art: '<div class="ex-token-pair"><img src="art/hans.svg" alt=""><span>→</span><img src="art/shans.svg" alt="">'
      + '</div>',
  },
  vote: {
    tag: 'Stakers decide',
    title: 'Govern your society',
    copy: 'HANS stakers decide which projects merge into HANS Society. Staked HANS gives you the ballots to govern '
      + 'our future.',
    url: '/vote',
    action: 'Explore merger votes',
    art: '<img src="art/vote-ballot.svg" alt="">',
  },
  hub: {
    tag: 'The heart of the society',
    title: 'Community hub',
    copy: 'Enter the Hub, our community town square. Explore a digital world and meet other Hansians in clubs built '
      + 'by HANS projects.',
    url: '/hub',
    action: 'Enter the Hub',
    art: '<img src="art/hans-mark.svg" alt=""><span class="ex-orbit-project luma">'
      + '<img src="https://app.joinhans.io/assets/luma-logo.png" alt=""></span><span class="ex-orbit-project iris">'
      + '<img src="https://app.joinhans.io/assets/project-iris.webp" alt=""></span>'
      + '<span class="ex-orbit-project superseed"><img src="art/superseed-mintfield.svg" alt=""></span>',
  },
};
