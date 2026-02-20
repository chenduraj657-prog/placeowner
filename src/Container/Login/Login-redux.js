import Login from './Login';
import { withNavigation } from '../../Common/withNavigation';
import { connect } from 'react-redux';
import LoginRequest from './Login-slice';

const mapStateToProps = (state) => {
  // console.log('login---->', state.Login);
  return {};
};

const mapDispatchToProps = (dispatch) => {
  return {
    Loginrequest: (data) => dispatch(LoginRequest(data)),
    // getcategoryRequest: (data) => dispatch(getcategoryRequest(data)),
  };  
};

export default withNavigation(
  connect(mapStateToProps, mapDispatchToProps)(Login),
);
