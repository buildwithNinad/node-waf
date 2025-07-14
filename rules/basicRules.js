module.exports = [
    {
      name: 'SQL Injection',
      regex: /(\%27)|(\')|(\-\-)|(\%23)|(#)/i
    },
    {
      name: 'XSS Attack',
      regex: /<script.*?>.*?<\/script>/i
    },
    {
      name: 'LFI Attack',
      regex: /(\.\.\/)/i
    },
    {
      name: 'Command Injection',
      regex: /(;|\||\&)/i
    }
  ];
  