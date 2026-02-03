export class GenderMap {

  static readonly map: any = {
    'KIH_UAT': {
      'FEMALE': 'Female/Perempuan',
      'MALE': 'Male/Laki-laki',
      'UNSPECIFIED': 'Unknown'
    },
    'KIH_PROD': {
      'FEMALE': 'Female/Perempuan',
      'MALE': 'Male/Laki-laki',
      'UNSPECIFIED': 'Unknown'
    }
  }

  static getGenderFromMap(gender: string, env: string) {
    let s = gender;
    if (env in GenderMap.map) {
      s = GenderMap.map[env][gender];
    }

    return s.toUpperCase();
  }
}