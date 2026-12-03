// The five live islands exactly as the competition opened with them (SPEC.md B3): the tests compare the data with
// this copy. No task changes it.
export const ORDER = Object.freeze(['earn', 'swap', 'stake', 'vote', 'hub']);

export const PLACES = Object.freeze({
  earn: { x: 0.5052, y: 0.6596, label: 'Earn',
    orb: '<img src="art/ubai.svg" alt="">' },
  swap: { x: 0.1761, y: 0.4836, label: 'Swap',
    orb: '⇄' },
  stake: { x: 0.8467, y: 0.3034, label: 'Stake',
    orb: '<img src="art/shans.svg" alt="">' },
  vote: { x: 0.3438, y: 0.256, label: 'Vote',
    orb: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="11" width="17" height="9" rx="2.5"/>'
      + '<path d="M8 11V5.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1V11"/><path d="m9.6 7.9 1.6 1.5 3.2-3.4"/></svg>' },
  hub: { x: 0.5009, y: 0.3533, label: 'The Hub',
    orb: '<img src="art/hans-mark.svg" alt="">' },
});

export const REGIONS = Object.freeze({
  earn: 'M978 1643C972 1618 984 1587 996 1558C1008 1529 1024 1493 1048 1467C1072 1441 1105 1420 1143 1403'
    + 'C1181 1386 1232 1372 1277 1362C1322 1352 1367 1350 1412 1343C1457 1336 1499 1326 1547 1320'
    + 'C1595 1314 1654 1310 1702 1309C1750 1308 1799 1314 1838 1317C1877 1320 1900 1328 1936 1325'
    + 'C1972 1322 2014 1307 2053 1298C2092 1289 2128 1277 2171 1271C2214 1265 2259 1258 2308 1260'
    + 'C2357 1262 2414 1270 2466 1280C2518 1290 2577 1306 2623 1322C2669 1338 2706 1356 2741 1373'
    + 'C2776 1390 2807 1405 2832 1427C2857 1449 2878 1477 2890 1505C2902 1533 2907 1566 2901 1597'
    + 'C2895 1628 2879 1663 2856 1689C2833 1715 2800 1735 2761 1754C2722 1773 2672 1789 2619 1803'
    + 'C2566 1817 2504 1828 2442 1836C2380 1844 2312 1847 2247 1850C2182 1853 2118 1852 2053 1852'
    + 'C1988 1852 1924 1853 1859 1851C1794 1849 1730 1843 1666 1838C1602 1833 1538 1829 1474 1822'
    + 'C1410 1815 1340 1808 1282 1798C1224 1788 1170 1774 1128 1759C1086 1744 1057 1728 1032 1709'
    + 'C1007 1690 984 1668 978 1643Z',
  swap: 'M240 1100C241 1083 243 1058 252 1039C261 1020 275 1003 292 988C309 973 333 962 355 949'
    + 'C377 936 399 914 422 907C445 900 468 907 494 904C520 901 547 893 575 890C603 887 632 885 660 887'
    + 'C688 889 714 898 741 904C768 910 800 914 822 924C844 934 861 947 876 964C891 981 902 1003 910 1024'
    + 'C918 1045 922 1070 921 1092C920 1114 917 1133 902 1153C887 1173 860 1195 832 1211C804 1227 768 1240 731 1248'
    + 'C694 1256 652 1258 612 1259C572 1260 532 1258 494 1253C456 1248 418 1238 385 1226C352 1214 317 1197 294 1183'
    + 'C271 1169 255 1155 246 1141C237 1127 239 1117 240 1100Z',
  stake: 'M2668 662C2665 647 2675 628 2687 613C2699 598 2719 585 2741 572C2763 559 2790 540 2821 535'
    + 'C2852 530 2898 542 2928 539C2958 536 2978 518 3004 515C3030 512 3061 508 3082 519C3103 530 3109 574 3131 583'
    + 'C3153 592 3186 572 3213 574C3240 576 3267 585 3295 592C3323 599 3354 607 3381 614C3408 621 3432 624 3458 632'
    + 'C3484 640 3516 647 3535 659C3554 671 3570 688 3575 703C3580 718 3578 737 3563 747C3548 757 3510 760 3482 764'
    + 'C3454 768 3422 770 3393 773C3364 776 3343 782 3309 785C3275 788 3233 790 3189 789C3145 788 3093 785 3045 781'
    + 'C2997 777 2944 771 2901 764C2858 757 2823 749 2790 739C2757 729 2725 718 2705 705C2685 692 2671 677 2668 662Z',
  vote: 'M981 598C978 589 984 575 988 566C992 557 996 550 1004 543C1012 536 1024 529 1036 523'
    + 'C1048 517 1064 513 1076 507C1088 501 1094 492 1108 488C1122 484 1142 483 1160 480C1178 477 1204 478 1214 470'
    + 'C1224 462 1212 440 1220 432C1228 424 1248 421 1262 421C1276 421 1298 423 1306 430C1314 437 1302 456 1310 462'
    + 'C1318 468 1338 468 1352 467C1366 466 1378 460 1392 458C1406 456 1424 460 1436 458C1448 456 1449 450 1462 448'
    + 'C1475 446 1497 444 1514 444C1531 444 1553 445 1562 450C1571 455 1562 469 1570 476C1578 483 1599 488 1612 494'
    + 'C1625 500 1641 506 1650 514C1659 522 1665 533 1666 542C1667 551 1665 559 1656 567C1647 575 1630 582 1614 588'
    + 'C1598 594 1580 600 1562 606C1544 612 1526 617 1508 622C1490 627 1472 631 1452 634C1432 637 1410 640 1388 642'
    + 'C1366 644 1343 646 1320 646C1297 646 1273 646 1250 645C1227 644 1203 644 1180 643C1157 642 1133 640 1112 638'
    + 'C1091 636 1069 633 1052 630C1035 627 1020 624 1008 619C996 614 984 607 981 598Z',
  hub: 'M1414 884C1417 868 1426 840 1442 822C1458 804 1483 787 1507 773C1531 759 1560 748 1588 736'
    + 'C1616 724 1646 715 1677 704C1708 693 1741 680 1775 671C1809 662 1846 651 1882 647C1918 643 1956 643 1992 647'
    + 'C2028 651 2066 662 2099 673C2132 684 2160 701 2190 715C2220 729 2250 742 2277 757C2304 772 2330 786 2351 803'
    + 'C2372 820 2393 838 2405 857C2417 876 2426 896 2425 916C2424 936 2417 960 2401 978C2385 996 2360 1014 2331 1027'
    + 'C2302 1040 2266 1050 2228 1059C2190 1068 2147 1074 2105 1079C2063 1084 2019 1088 1978 1090'
    + 'C1937 1092 1900 1091 1860 1089C1820 1087 1779 1082 1741 1076C1703 1070 1666 1062 1631 1051'
    + 'C1596 1040 1562 1028 1533 1013C1504 998 1478 978 1459 963C1440 948 1430 934 1422 921'
    + 'C1414 908 1411 900 1414 884Z',
});

export const CARDS = Object.freeze({
  earn: {
    tag: 'Your contribution counts',
    title: 'Earn UBAI',
    copy: 'Complete bounties across HANS Society. Earn UBAI and convert it to HANS when quarterly swap offers open.',
    url: '/earn',
    action: 'Explore bounties',
    art: '<img src="art/earn-bot.svg" alt="">',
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
});
