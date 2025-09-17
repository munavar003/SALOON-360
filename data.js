var APP_DATA = {
  "scenes": [
    {
      "id": "0-cutting-",
      "name": "CUTTING ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.0877202551961993,
        "pitch": 0.005268873362721749,
        "fov": 1.048642324218003
      },
      "linkHotspots": [
        {
          "yaw": 1.6329334666653148,
          "pitch": 0.1110910296123393,
          "rotation": 6.283185307179586,
          "target": "2-passage"
        },
        {
          "yaw": 1.2612596445944746,
          "pitch": 0.14658800257819316,
          "rotation": 5.497787143782138,
          "target": "4-strightening-space"
        },
        {
          "yaw": -1.2888439340184341,
          "pitch": -0.00470166414359241,
          "rotation": 2.356194490192345,
          "target": "1-cutting-space"
        },
        {
          "yaw": -2.2223588106363152,
          "pitch": 0.34933551142827923,
          "rotation": 5.497787143782138,
          "target": "3-reception"
        },
        {
          "yaw": 1.698409903286989,
          "pitch": 0.27095396989532183,
          "rotation": 1.5707963267948966,
          "target": "5-spacial-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-cutting-space",
      "name": "CUTTING SPACE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.023218855237651326,
        "pitch": -0.0002317075283748693,
        "fov": 0.8872487568185731
      },
      "linkHotspots": [
        {
          "yaw": -0.4286240775970036,
          "pitch": 0.1698716163094769,
          "rotation": 4.71238898038469,
          "target": "0-cutting-"
        },
        {
          "yaw": 0.23526359064188362,
          "pitch": 0.04159607508183072,
          "rotation": 3.141592653589793,
          "target": "2-passage"
        },
        {
          "yaw": 0.12207681290295369,
          "pitch": 0.12602714664501136,
          "rotation": 4.71238898038469,
          "target": "4-strightening-space"
        },
        {
          "yaw": 0.3229821085182323,
          "pitch": 0.13736677164046363,
          "rotation": 1.5707963267948966,
          "target": "5-spacial-area"
        },
        {
          "yaw": 1.1258682366549806,
          "pitch": 0.29062224946633464,
          "rotation": 5.497787143782138,
          "target": "3-reception"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-passage",
      "name": "PASSAGE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.001178527401036078,
        "pitch": -0.0015019000783880188,
        "fov": 1.1189155583991413
      },
      "linkHotspots": [
        {
          "yaw": -0.8760891130179367,
          "pitch": 0.13452004150732222,
          "rotation": 4.71238898038469,
          "target": "4-strightening-space"
        },
        {
          "yaw": 0.9789432765225268,
          "pitch": 0.32666840449407175,
          "rotation": 0.7853981633974483,
          "target": "5-spacial-area"
        },
        {
          "yaw": -2.4078197583662373,
          "pitch": 0.19871087726122383,
          "rotation": 1.5707963267948966,
          "target": "0-cutting-"
        },
        {
          "yaw": -2.8163228430635776,
          "pitch": 0.07571879106223278,
          "rotation": 3.141592653589793,
          "target": "1-cutting-space"
        },
        {
          "yaw": -3.114513337302144,
          "pitch": 0.21958315474297052,
          "rotation": 4.71238898038469,
          "target": "3-reception"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-reception",
      "name": "RECEPTION",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.018463075256127226,
        "pitch": -0.013234331694533807,
        "fov": 1.0416942511211815
      },
      "linkHotspots": [
        {
          "yaw": -1.038083521683923,
          "pitch": 0.24491532259171045,
          "rotation": 7.0685834705770345,
          "target": "1-cutting-space"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-strightening-space",
      "name": "STRIGHTENING SPACE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.0011696095798221506,
        "pitch": -0.014735094613170574,
        "fov": 1.1060031326643858
      },
      "linkHotspots": [
        {
          "yaw": 1.9142778709556856,
          "pitch": 0.23865066793348788,
          "rotation": 0,
          "target": "2-passage"
        },
        {
          "yaw": -1.6521470232205537,
          "pitch": 0.08832263508446658,
          "rotation": 4.71238898038469,
          "target": "3-reception"
        },
        {
          "yaw": -1.3212800896122197,
          "pitch": -0.00856709641350406,
          "rotation": 3.141592653589793,
          "target": "1-cutting-space"
        },
        {
          "yaw": -1.2422735102553162,
          "pitch": 0.09014105358707525,
          "rotation": 1.5707963267948966,
          "target": "0-cutting-"
        },
        {
          "yaw": -3.0695292010298907,
          "pitch": 0.20248003914627333,
          "rotation": 0,
          "target": "5-spacial-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-spacial-area",
      "name": "SPACIAL AREA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.0038985360416585735,
        "pitch": -0.02478917805204972,
        "fov": 0.8209903201155124
      },
      "linkHotspots": [
        {
          "yaw": -0.8242838924141402,
          "pitch": 0.02942738694960667,
          "rotation": 5.497787143782138,
          "target": "2-passage"
        },
        {
          "yaw": 2.910972844967298,
          "pitch": 0.09116145614200377,
          "rotation": 0.7853981633974483,
          "target": "4-strightening-space"
        },
        {
          "yaw": 1.3690764810923692,
          "pitch": 0.06638869667201064,
          "rotation": 4.71238898038469,
          "target": "3-reception"
        },
        {
          "yaw": 1.6315339466987062,
          "pitch": -0.008722301070966054,
          "rotation": 3.141592653589793,
          "target": "1-cutting-space"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "SALON",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
