// Copyright 2026, University of Colorado Boulder

/* eslint-disable */
/* @formatter:off */

/**
 * Auto-generated from modulify, DO NOT manually modify.
 */

import getStringModule from '../../chipper/js/browser/getStringModule.js';
import type LocalizedStringProperty from '../../chipper/js/browser/LocalizedStringProperty.js';
import maSim from './maSim.js';

type StringsType = {
  'ma-sim': {
    'titleStringProperty': LocalizedStringProperty;
  };
  'screen': {
    'nameStringProperty': LocalizedStringProperty;
  }
};

const MaSimStrings = getStringModule( 'MA_SIM' ) as StringsType;

maSim.register( 'MaSimStrings', MaSimStrings );

export default MaSimStrings;
