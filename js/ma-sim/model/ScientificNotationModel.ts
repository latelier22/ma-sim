import NumberProperty from '../../../../axon/js/NumberProperty.js';
import DerivedProperty from '../../../../axon/js/DerivedProperty.js';

export default class ScientificNotationModel {

  public readonly valueProperty = new NumberProperty( 0 );

  public readonly mantissaProperty = new DerivedProperty( [ this.valueProperty ], x => {
    if ( x === 0 ) { return 0; }
    const sign = x < 0 ? -1 : 1;
    const abs = Math.abs( x );
    const n = Math.floor( Math.log10( abs ) );
    return sign * ( abs / Math.pow( 10, n ) );
  } );

  public readonly exponentProperty = new DerivedProperty( [ this.valueProperty ], x => {
    if ( x === 0 ) { return 0; }
    return Math.floor( Math.log10( Math.abs( x ) ) );
  } );

  public readonly scientificStringProperty = new DerivedProperty(
    [ this.mantissaProperty, this.exponentProperty ],
    ( a, n ) => `${Number( a.toPrecision( 3 ) )} × 10^${n}`
  );

  public readonly stepsStringProperty = new DerivedProperty(
    [ this.valueProperty, this.mantissaProperty, this.exponentProperty ],
    ( x, a, n ) => {
      if ( x === 0 ) { return '0 = 0 × 10^0'; }
      const moves = n > 0 ? `${n} déplacement(s) de la virgule vers la gauche` :
                    n < 0 ? `${Math.abs( n )} déplacement(s) de la virgule vers la droite` :
                            '0 déplacement';
      return [
        `Nombre tiré : ${x}`,
        `Objectif : 1 ≤ |a| < 10`,
        `Déplacement : ${moves}`,
        `a = ${Number( a.toPrecision( 3 ) )}, n = ${n}`,
        `ES : ${Number( a.toPrecision( 3 ) )} × 10^${n}`
      ].join( '\n' );
    }
  );

  public randomize(): void {
    const exp = Math.floor( Math.random() * 19 ) - 9;      // -9..+9
    const mant = ( Math.floor( Math.random() * 900 ) + 100 ) / 100; // 1.00..9.99
    const sign = Math.random() < 0.25 ? -1 : 1;
    this.valueProperty.value = sign * mant * Math.pow( 10, exp );
  }

  public reset(): void {
    this.valueProperty.reset();
  }
}
