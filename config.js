/* Sav's settings for Little Wins: which trackers show, money fields, prompts and colours. */
window.LW_CONFIG = {
  steps: false,
  nicotine: false,
  alcohol: false,
  weight: true,
  weightUnit: 'kg',
  weighDay: 0, // 0 = Sunday, 1 = Monday … 6 = Saturday
  money: [['savings', 'Savings', 'save'], ['flex', 'Flex', 'debt']],
  prompts: ['Someone who helped you today', 'Something the kids said or did', 'A small win at work', 'A moment with Jim',
    'Something you usually take for granted', 'Something your body did well', 'Something that made you laugh', 'A bit of progress you made']
};
(function (s) {
  s.setProperty('--lime', '#C9B6FF');
  s.setProperty('--lime2', '#9C86E0');
  s.setProperty('--acc-bg', '#1D1A2A');
  s.setProperty('--acc-line', '#3A3155');
  s.setProperty('--acc-btn', '#2B2540');
})(document.documentElement.style);
