import Register from './Register';
import { withNavigation } from '../../Common/withNavigation';
import { connect } from 'react-redux';
import { RegisterRequest, getRoleRequest } from './Register-slice';

const mapStateToProps = state => {
  // console.log('login---->', state.Register.Register);
  return {
    Roledata: state.Register.Roledata?.data,
    Registerdata: state.Register?.Register,
  };
};

const mapDispatchToProps = dispatch => {
  return {
    // getcategoryRequest: (data) => dispatch(getcategoryRequest(data)),
    RegisterRequest: data => dispatch(RegisterRequest(data)),
    getRoleRequest: data => dispatch(getRoleRequest(data)),
  };
};

export default withNavigation(
  connect(mapStateToProps, mapDispatchToProps)(Register),
);
